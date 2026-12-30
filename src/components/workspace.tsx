'use client'
import {createContext,useCallback,useContext,useEffect,useMemo,useRef,useState} from 'react'
import {toast} from 'sonner'
import Loading from '@/app/loading'
import {workspaceSchema,type Change,type Workspace,type Exam,type Question,type Session} from '@/lib/model'
import {initial,stats,streak} from '@/lib/study'
import {bank} from '@/lib/catalog'
import {connected} from '@/lib/supabase/client'
type Method='POST'|'PATCH'|'DELETE'
type Context={data:Workspace,exam:Exam,questions:Question[],sessions:Session[],metrics:ReturnType<typeof stats>,save:(changes:Partial<Workspace>,change:Change,method?:Method)=>Promise<boolean>,selectExam:(e:Exam)=>Promise<boolean>,cloud:boolean,clearDemo:()=>void}
const Store=createContext<Context|null>(null)
const key='omniprep.workspace.v1'
export function useStudy(){const v=useContext(Store);if(!v)throw Error('No workspace');return v}
export function Provider({children}:{children:React.ReactNode}){
 const [data,set]=useState<Workspace>(),[cloud,online]=useState(false),[error,fail]=useState(false)
 const ref=useRef<Workspace|undefined>(undefined)
 const working=useRef(false)
 const [day,tick]=useState(0)
 useEffect(()=>{
 const timer=setInterval(()=>tick(n=>n+1),60000)
 let active=true
 async function load(){
 if(connected){
 const r=await fetch('/api/exams?view=workspace',{cache:'no-store'})
 if(r.ok){const d=workspaceSchema.parse(await r.json());if(active){online(true);set(d);ref.current=d}return}
 if(r.status!==401)throw Error()
 }
 const raw=localStorage.getItem(key)
 const d=raw?workspaceSchema.parse(JSON.parse(raw)):initial()
 if(active){localStorage.setItem(key,JSON.stringify(d));set(d);ref.current=d}
 }
 load().catch(()=>{if(active)fail(true)})
 function sync(e:StorageEvent){if(e.key===key&&e.newValue&&!connected){const parsed=workspaceSchema.safeParse(JSON.parse(e.newValue));if(parsed.success){ref.current=parsed.data;set(parsed.data)}}}
 window.addEventListener('storage',sync)
 return ()=>{active=false;clearInterval(timer);window.removeEventListener('storage',sync)}
 },[])
 const save=useCallback(async(patch:Partial<Workspace>,change:Change,method:Method='POST')=>{
 if(working.current){toast.error('A change is saving. Please retry in a moment.');return false}
 working.current=true
 try{
 const d=workspaceSchema.parse({...ref.current,...patch})
 if(cloud){
 const r=await fetch('/api/exams',{method,headers:{'content-type':'application/json'},body:JSON.stringify(change)})
 if(!r.ok)throw Error()
 }else localStorage.setItem(key,JSON.stringify(d))
 ref.current=d;set(d);return true
 }catch{toast.error('Change could not be saved. Check your entries, storage and connection.');return false}
 finally{working.current=false}
 },[cloud])
 const value=useMemo<Context|null>(()=>{
 if(!data)return null
 const exam=data.exams.find(e=>e.id===data.profile.target_exam_id)??data.exams[0]
 const questions=[...bank(exam),...data.questions.filter(q=>q.exam_id===exam.id)]
 const sessions=data.sessions.filter(s=>s.exam_id===exam.id)
 const selectExam=async(e:Exam)=>{
 if(ref.current?.profile.target_exam_id===e.id)return true
 const profile={...data.profile,target_exam_id:e.id,target_date:null,study_streak:streak(data.sessions)}
 return save({profile},{type:'profile',value:profile},'PATCH')
 }
 const clearDemo=()=>{
 if(cloud||!data.demo)return
 const d=initial(false)
 localStorage.setItem(key,JSON.stringify(d));ref.current=d;set(d)
 }
 return {data,exam,sessions,questions,metrics:stats(questions,sessions),selectExam,cloud,save,clearDemo,day}
 },[cloud,data,save,day])
 if(error)return <div className="max-w-md mx-auto my-24 card stack"><h2>Workspace unavailable</h2><p>Check browser storage or your cloud connection. Saved data has been left intact.</p><button onClick={()=>location.reload()}>Retry</button></div>
 if(!value)return <Loading/>
 return <Store.Provider value={value}>{children}</Store.Provider>
}
