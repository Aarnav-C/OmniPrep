import {writeFileSync} from 'node:fs'
import {exams,bank} from '../src/lib/catalog'
function insert<T extends object>(table:string, rows:T[]){
 const body=JSON.stringify(rows).replaceAll("'","''")
 return `insert into public.${table} select * from jsonb_populate_recordset(null::public.${table}, '${body}'::jsonb) on conflict(id) do nothing;\n`
}
writeFileSync('supabase/seed.sql','-- Generated from src/lib/catalog.ts by npm run seed\n'+insert('exams',exams)+exams.map(e=>insert('questions',bank(e))).join(''))
