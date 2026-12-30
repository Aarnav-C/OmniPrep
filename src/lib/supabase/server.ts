import 'server-only'
import {createServerClient} from '@supabase/ssr'
import {cookies} from 'next/headers'
import {url,key,connected} from './client'
export async function serverClient(token?:string){
 const jar=await cookies()
 return createServerClient(url,key,{cookies:{getAll:()=>token?[]:jar.getAll(),setAll(items){
  for(const {name,value,options} of items)jar.set(name,value,options)
 }}})
}
export async function auth(request?:Request){
 if(!connected)return null
 const token=request?.headers.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1]
 const db=await serverClient(token)
 const {data:{user}}=await db.auth.getUser(token)
 return user?{db,user}:null
}
