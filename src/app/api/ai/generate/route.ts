import {auth} from '@/lib/supabase/server'
import {requestSchema} from '@/lib/model'
import {limit} from '@/lib/rate-limit'
import {generate} from '@/lib/ai/provider'
import {input,json} from '@/lib/http'
export const maxDuration=55
export async function POST(req:Request){
 const body=requestSchema.safeParse(await input(req,4096))
 if(!body.success)return json({error:'Check the exam, section, topic and number of questions.'},400)
 const account=await auth(req)
 if(!account)return json({error:'Cloud sign-in is required for AI. Choose the built-in bank or add your own questions.'},401)
 if(!limit(account.user.id)||!limit('all',60,3600000))return json({error:'Generation limit reached. Try the practice bank.'},429)
 const result=await generate(body.data)
 return result?json(result):json({error:'No verified question set was available. Try the practice bank.'},503)
}
