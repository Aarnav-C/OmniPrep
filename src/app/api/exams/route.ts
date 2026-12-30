import {z} from 'zod'
import {auth} from '@/lib/supabase/server'
import {createSchema,deleteSchema,updateSchema} from '@/lib/model'
import {input,json} from '@/lib/http'
import {exams} from '@/lib/catalog'
const unauthorized=()=>json({error:'Sign in to sync data.'},401)
const problem=()=>json({error:'Unable to save this change. Check permissions and retry.'},409)
const invalid=()=>json({error:'Invalid request.'},400)
const tables={profile:'profiles',exam:'exams',task:'study_tasks',card:'flashcards',session:'practice_sessions'}
export async function GET(req:Request){
 const parsed=z.object({view:z.enum(['registry','workspace']).default('registry')}).strict().safeParse(Object.fromEntries(new URL(req.url).searchParams))
 if(!parsed.success)return invalid()
 const account=await auth()
 if(!account)return parsed.data.view==='registry'?json({exams}):unauthorized()
 const {db,user}=account
 const registry=await db.from('exams').select('*').order('id')
 if(registry.error)return problem()
 if(parsed.data.view==='registry')return json({exams:registry.data})
 const [profile,questions,tasks,cards,sessions]=await Promise.all([
 db.from('profiles').select('*').maybeSingle(),
 db.from('questions').select('*').eq('user_id',user.id),
 db.from('study_tasks').select('*').order('due_date'),
 db.from('flashcards').select('*').order('next_review_at'),
 db.from('practice_sessions').select('*,answers:session_answers(*)').order('completed_at',{ascending:false}).order('position',{referencedTable:'session_answers'}).limit(250)
 ])
 if([profile,questions,tasks,cards,sessions].some(x=>x.error))return problem()
 return json({profile:{full_name:user.user_metadata.full_name||'Student',daily_goal:30,target_date:null,study_streak:0,...profile.data,target_exam_id:profile.data?.target_exam_id??exams[0].id},exams:registry.data,questions:questions.data,tasks:tasks.data,cards:cards.data,sessions:sessions.data,demo:false})
}
export async function POST(req:Request){
 const body=createSchema.safeParse(await input(req))
 if(!body.success)return invalid()
 const account=await auth()
 if(!account)return unauthorized()
 const {db,user}=account
 const data=body.data
 const result=data.type==='session'?await db.rpc('record_attempt',{attempt:data.value,responses:data.value.answers,cards:data.cards}):
 data.type==='questions'?await db.from('questions').insert(data.value.map(q=>({...q,user_id:user.id}))):
 data.type==='tasks'?await db.from('study_tasks').insert(data.value):
 await db.from(tables[data.type]).insert({...data.value,user_id:user.id})
 return result.error?problem():json({ok:true},201)
}
export async function PATCH(req:Request){
 const body=updateSchema.safeParse(await input(req))
 if(!body.success)return invalid()
 const account=await auth()
 if(!account)return unauthorized()
 const {db,user}=account
 const data=body.data
 const result=data.type==='profile'?await db.from('profiles').upsert({...data.value,id:user.id,updated_at:new Date().toISOString()}):
 await db.from(tables[data.type]).update(data.value).eq('id',data.value.id).eq('user_id',user.id).select('id').single()
 return result.error?problem():json({ok:true})
}
export async function DELETE(req:Request){
 const body=deleteSchema.safeParse(await input(req))
 if(!body.success)return invalid()
 const account=await auth()
 if(!account)return unauthorized()
 const {type,id}=body.data
 const result=await account.db.from(tables[type]).delete().eq('id',id).eq(type==='profile'?'id':'user_id',account.user.id).select('id').single()
 return result.error?problem():json({ok:true})
}
