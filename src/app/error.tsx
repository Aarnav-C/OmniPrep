'use client'
export default function ErrorBoundary({reset}:{reset:()=>void}){
 return <main className="card mx-auto mt-20 max-w-md stack"><h1>Something went wrong</h1><p>Your saved progress is still on this device or in your account.</p><button onClick={reset}>Try again</button></main>
}
