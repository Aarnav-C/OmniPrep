create table public.exams (
 id uuid primary key default gen_random_uuid(),
 user_id uuid references auth.users on delete cascade,
 slug text not null unique check(slug ~ '^[a-z0-9-]{1,90}$'),
 name text not null check(length(name) between 1 and 80),
 region text not null, category text not null, description text not null,
 scoring_scale text not null, sections_json jsonb not null check(jsonb_typeof(sections_json)='array' and jsonb_array_length(sections_json)>0)
);
create table public.profiles (
 id uuid primary key references auth.users on delete cascade,
 full_name text not null default '' check(length(full_name)<=80),
 target_exam_id uuid references public.exams on delete set null,
 target_date date, study_streak int not null default 0 check(study_streak>=0),
 daily_goal int not null default 30 check(daily_goal between 5 and 600),
 updated_at timestamptz not null default now()
);
create table public.questions (
 id uuid primary key default gen_random_uuid(), user_id uuid references auth.users on delete cascade,
 exam_id uuid not null references public.exams on delete cascade,
 section text not null, topic text not null, difficulty text not null check(difficulty in ('Easy','Medium','Hard')),
 prompt text not null, options_json jsonb not null check(jsonb_array_length(options_json)=4),
 correct_answer int not null check(correct_answer between 0 and 3),
 explanation text not null, source text not null, hint text not null,
 steps jsonb not null default '[]', breakdown jsonb not null default '[]',
 unique(id,exam_id)
);
create table public.practice_sessions (
 id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
 exam_id uuid not null references public.exams on delete cascade,
 mode text not null check(mode in ('Timed','Adaptive','Tutor')), score integer not null check(score between 0 and 100),
 time_spent_sec int not null check(time_spent_sec>=0), completed_at timestamptz not null default now(),
 unique(id,user_id,exam_id)
);
create table public.session_answers (
 id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
 session_id uuid not null, exam_id uuid not null,
 question_id uuid not null, user_answer int check(user_answer between 0 and 3), is_correct boolean not null,
 time_taken_sec int not null check(time_taken_sec>=0), flagged boolean not null default false,
 position int not null check(position>=0), unique(session_id,position),
 foreign key(session_id,user_id,exam_id) references public.practice_sessions(id,user_id,exam_id) on delete cascade,
 foreign key(question_id,exam_id) references public.questions(id,exam_id) on delete cascade
);
create table public.flashcards (
 id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
 exam_id uuid not null references public.exams on delete cascade, front text not null, back text not null,
 ease_factor double precision not null default 2.5 check(ease_factor>=1.3), interval_days int not null default 0 check(interval_days>=0),
 repetitions int not null default 0 check(repetitions>=0), next_review_at timestamptz not null default now()
);
create table public.study_tasks (
 id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade,
 exam_id uuid not null references public.exams on delete cascade,
 title text not null check(length(title) between 1 and 140), due_date date not null, is_completed boolean default false not null,
 minutes int not null default 15 check(minutes between 1 and 600), kind text not null default 'Practice'
);
create index exam_owner on public.exams(user_id);
create index questions_exam on public.questions(exam_id,user_id);
create index sessions_owner on public.practice_sessions(user_id,completed_at desc);
create index answers_owner on public.session_answers(user_id,session_id);
create index answers_question on public.session_answers(question_id,exam_id);
create index cards_due on public.flashcards(user_id,next_review_at);
create index tasks_due on public.study_tasks(user_id,due_date);
create index profile_target on public.profiles(target_exam_id);
alter table public.exams enable row level security;
alter table public.profiles enable row level security;
alter table public.questions enable row level security;
alter table public.practice_sessions enable row level security;
alter table public.session_answers enable row level security;
alter table public.flashcards enable row level security;
alter table public.study_tasks enable row level security;

revoke all on public.exams,public.questions,public.profiles,public.practice_sessions,public.session_answers,public.flashcards,public.study_tasks from public,anon,authenticated;
grant select on public.exams,public.questions to anon;
grant select,insert,update,delete on public.exams,public.questions,public.profiles,public.practice_sessions,public.session_answers,public.flashcards,public.study_tasks to authenticated;
create policy registry on public.exams for select using (user_id is null or user_id=(select auth.uid()));
create policy custom_exams on public.exams for all to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));
create policy profile on public.profiles for all to authenticated using(id=(select auth.uid())) with check(id=(select auth.uid()) and (target_exam_id is null or exists(select 1 from public.exams e where e.id=target_exam_id)));
create policy sample_questions on public.questions for select using(user_id is null);
do $$
declare rel text;
begin
 foreach rel in array array['questions','practice_sessions','study_tasks','flashcards'] loop
 execute format('create policy own_rows on public.%I for all to authenticated using (user_id=(select auth.uid())) with check(user_id=(select auth.uid()) and exists(select 1 from public.exams e where e.id=exam_id))',rel);
 end loop;
end $$;
create policy own_answers on public.session_answers for all to authenticated using(user_id=(select auth.uid())) with check(user_id=(select auth.uid()) and exists(select 1 from public.questions q where q.id=question_id));

-- Score and write an attempt, all answers and new review cards in one transaction.
create function public.record_attempt(attempt jsonb, responses jsonb, cards jsonb)
returns void language plpgsql security invoker set search_path='' as $$
declare eid uuid := (attempt->>'exam_id')::uuid; sid uuid := (attempt->>'id')::uuid;
begin
 if jsonb_array_length(responses) not between 1 and 100 then raise exception 'Invalid attempt'; end if;
 insert into public.practice_sessions(id,exam_id,mode,score,time_spent_sec,completed_at)
 values(sid,eid,attempt->>'mode',0,(attempt->>'time_spent_sec')::integer,(attempt->>'completed_at')::timestamptz);
 insert into public.session_answers(session_id,exam_id,question_id,user_answer,is_correct,time_taken_sec,flagged,position)
 select sid,eid,q.id,(r->>'user_answer')::int,coalesce((r->>'user_answer')::int=q.correct_answer,false),
 (r->>'time_taken_sec')::int,(r->>'flagged')::bool,ord-1
 from jsonb_array_elements(responses) with ordinality as t(r,ord)
 join public.questions q on q.id=(r->>'question_id')::uuid and q.exam_id=eid;
 if (select count(*) from public.session_answers where session_id=sid)<>jsonb_array_length(responses) then raise exception 'Question unavailable'; end if;
 update public.practice_sessions set score=(select round(avg(is_correct::int)*100) from public.session_answers where session_id=sid) where id=sid;
 insert into public.flashcards(id,exam_id,front,back)
 select (c->>'id')::uuid,eid,c->>'front',c->>'back' from jsonb_array_elements(cards) c;
end $$;
revoke execute on function public.record_attempt from public,anon;
grant execute on function public.record_attempt to authenticated;
