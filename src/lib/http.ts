import {NextResponse} from 'next/server'
export const json=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{'Cache-Control':'private, no-store'}})
export async function input(req:Request,max=500000){
 if(!req.headers.get('content-type')?.startsWith('application/json')||req.headers.get('sec-fetch-site')==='cross-site')return null
 const reader=req.body?.getReader()
 if(!reader)return null
 try{
 let size=0,text=''
 const decoder=new TextDecoder()
 while(true){
 const {done,value}=await reader.read()
 if(done)break
 if((size+=value.length)>max){await reader.cancel();return null}
 text+=decoder.decode(value,{stream:true})
 }
 return JSON.parse(text+decoder.decode()) as unknown
 }catch{return null}
}
