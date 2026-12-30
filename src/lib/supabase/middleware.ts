import {createServerClient} from '@supabase/ssr'
import {NextResponse,type NextRequest} from 'next/server'
import {url,key,connected} from './client'
export async function refresh(request:NextRequest){
 let response=NextResponse.next({request})
 if(!connected||!request.cookies.getAll().some(c=>c.name.startsWith('sb-')))return response
 const client=createServerClient(url,key,{cookies:{getAll:()=>request.cookies.getAll(),setAll(items){
  for(const {name,value} of items)request.cookies.set(name,value)
  response=NextResponse.next({request})
  for(const {name,value,options} of items)response.cookies.set(name,value,options)
  response.headers.set('Cache-Control','private, no-store')
 }}})
 await client.auth.getClaims()
 return response
}
