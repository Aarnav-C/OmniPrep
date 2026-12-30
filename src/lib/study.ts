import type {Card,Exam,Question,Session,Task,Workspace} from './model'
import {exams,bank} from './catalog'
export const uuid=()=>crypto.randomUUID()
export function dateKey(d=new Date()){
 return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)
}
export function shift(n:number,d=new Date()){
 const day=new Date(d)
 day.setDate(day.getDate()+n)
 return day
}
export function countdown(target:string|null){
 return target?Math.round((Date.parse(target)-Date.parse(dateKey()))/86400000):null
}
export const dayLabel=(d:string)=>new Date(d+'T12:00').toLocaleDateString('en-US',{month:'short',day:'numeric'})
export function newCard(exam_id:string,front:string,back:string):Card{
 return {id:uuid(),exam_id,front,back,ease_factor:2.5,interval_days:0,repetitions:0,next_review_at:new Date().toISOString()}
}
export function task(exam_id:string,title:string,kind:Task['kind'],minutes:number,offset=0):Task{
 return {id:uuid(),exam_id,title,kind,minutes,due_date:dateKey(shift(offset)),is_completed:false}
}
export function streak(sessions:Session[]){
 const days=new Set(sessions.map(s=>dateKey(new Date(s.completed_at))))
 let n=0
 const start=days.has(dateKey())?0:1
 while(days.has(dateKey(shift(-n-start))))n++
 return n
}
export function initial(demo=true):Workspace{
 const exam=exams[0],qs=bank(exam)
 const profile={full_name:demo?'Alex Morgan':'Student',target_exam_id:exam.id,target_date:demo?dateKey(shift(42)):null,study_streak:0,daily_goal:45}
 const base:Workspace={profile,demo,exams,sessions:[],cards:[],questions:[],tasks:[]}
 if(!demo)return base
 base.sessions=[22,20,21,18,19,16,18,14,15,12,14,10].map((right,i)=>{
 const answers=Array.from({length:25},(_,j)=>{
 const q=qs[(i*17+j*7)%qs.length]
 return {question_id:q.id,user_answer:(q.correct_answer+(j>=right?1:0))%4,flagged:false,time_taken_sec:60+i*3}
 })
 return {id:uuid(),exam_id:exam.id,mode:i%3===1?'Timed':'Adaptive',score:right*4,completed_at:shift(-i).toISOString(),time_spent_sec:25*(60+i*3),answers}
 })
 base.cards=[...qs.slice(60),...qs.slice(0,4)].map(q=>newCard(exam.id,q.prompt,q.options_json[q.correct_answer]+' — '+q.explanation))
 base.tasks=[{...task(exam.id,'Algebra fundamentals','Practice',25),is_completed:true},task(exam.id,'Reading and Writing','Practice',20),task(exam.id,'Review vocabulary','Flashcards',10),task(exam.id,'Math mini test','Mock exam',15)]
 return base
}
export function stats(qs:Question[],sessions:Session[]){
 const lookup=new Map(qs.map(q=>[q.id,q]))
 const answers=sessions.flatMap(s=>s.answers).map(a=>({q:lookup.get(a.question_id),correct:lookup.get(a.question_id)?.correct_answer===a.user_answer}))
 const percent=(a:typeof answers)=>a.length?Math.round(100*a.filter(x=>x.correct).length/a.length):0
 function mastery(section:string,topic?:string){
 const group=answers.filter(a=>a.q?.section===section&&(!topic||a.q.topic===topic))
 return {attempts:group.length,score:percent(group)}
 }
 return {mastery,accuracy:percent(answers),count:answers.length,readiness:percent(answers.slice(0,50)),time:sessions.reduce((n,s)=>n+s.time_spent_sec,0)}
}
export function adaptive(pool:Question[],all:Question[],sessions:Session[],count:number){
 const {mastery}=stats(all,sessions)
 const recent=new Set(sessions.slice(0,2).flatMap(s=>s.answers.map(a=>a.question_id)))
 const ranked=pool.map(q=>{
 const {score,attempts}=mastery(q.section,q.topic)
 const desired=!attempts?'Medium':score<55?'Easy':score<80?'Medium':'Hard'
 const priority=(attempts?score/100:.35)+(recent.has(q.id)?.5:0)+(q.difficulty===desired?0:.3)+Math.random()*.45
 return {q,priority}
 }).sort((a,b)=>a.priority-b.priority)
 return ranked.slice(0,count).map(x=>x.q)
}
export function plan(exam:Exam,total:number,minutes:number,statsForExam:ReturnType<typeof stats>){
 const topics=exam.sections_json.flatMap(s=>s.topics.map(t=>({name:t,score:statsForExam.mastery(s.name,t).score}))).sort((a,b)=>a.score-b.score)
 return Array.from({length:total},(_,i)=>i%7===6?task(exam.id,'Mixed timed practice','Mock exam',minutes,i):task(exam.id,topics[i%topics.length].name,i%3===2?'Review':'Practice',minutes,i))
}
