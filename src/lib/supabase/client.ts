import {createBrowserClient} from '@supabase/ssr'
export const url=process.env.NEXT_PUBLIC_SUPABASE_URL??''
export const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY??''
export const connected=Boolean(url&&key)
export function browserClient(){return createBrowserClient(url,key)}
