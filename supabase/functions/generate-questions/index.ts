// The Next.js route verifies the forwarded Supabase access token and applies quotas.
Deno.serve(async request=>{
 const auth=request.headers.get('authorization')
 if(!auth?.startsWith('Bearer '))return new Response('Sign in required',{status:401})
 if(request.method!=='POST')return new Response(null,{status:405})
 const origin=Deno.env.get('APP_URL')
 if(!origin?.startsWith('https://'))return new Response('Missing HTTPS app URL',{status:503})
 return fetch(new URL('/api/ai/generate',origin),{method:'POST',redirect:'error',headers:{authorization:auth,'content-type':'application/json'},body:request.body})
})
