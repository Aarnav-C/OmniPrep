'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {BookOpen,CalendarDays,ChartNoAxesColumnIncreasing,Clock3,LayoutDashboard,LogIn,Menu,PanelLeftClose,PanelLeftOpen,Settings,Sparkles,SwatchBook} from 'lucide-react'
import {useState} from 'react'
import {useStudy} from './workspace'
const nav=[['/dashboard','Dashboard',LayoutDashboard],['/practice','Practice',Clock3],['/flashcards','Flashcards',SwatchBook],['/planner','Planner',CalendarDays],['/analytics','Analytics',ChartNoAxesColumnIncreasing]] as const
export function Shell({children}:{children:React.ReactNode}){
 const path=usePathname(), [open,setOpen]=useState(true), {data,exam,cloud}=useStudy()
 return <div className="min-h-screen lg:flex">
  <aside className={`${open?'w-64':'w-20'} desktop-only sticky top-0 h-screen shrink-0 border-r border-stone-200 bg-white p-4 transition-all`}>
   <div className="flex items-center gap-3 px-2 py-3"><div className="grid size-9 place-items-center rounded-xl bg-orange-500 text-white"><Sparkles size={18}/></div>{open&&<span className="font-extrabold tracking-tight">omniprep</span>}</div>
   <div className="mt-9 flex flex-col gap-2">{nav.map(([href,label,Icon])=><Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${path===href?'bg-orange-50 text-orange-700':'text-stone-500 hover:bg-stone-50'}`}><Icon size={18}/>{open&&label}</Link>)}</div>
   <div className="absolute bottom-5 left-4 right-4"><Link href="/exams/sat" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-stone-500 hover:bg-stone-50"><BookOpen size={18}/>{open&&'Exam explorer'}</Link><Link href="/login" className="mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-stone-500 hover:bg-stone-50"><LogIn size={18}/>{open&&'Account'}</Link></div>
  </aside>
  <main className="min-w-0 flex-1"><header className="flex h-16 items-center justify-between border-b border-stone-200 bg-white/80 px-5 backdrop-blur"><button className="icon desktop-only" onClick={()=>setOpen(!open)}>{open?<PanelLeftClose/>:<PanelLeftOpen/>}</button><div className="flex items-center gap-2 text-sm font-bold"><span className="size-2 rounded-full bg-orange-500"/>{exam.name}<span className="text-stone-400">·</span>{cloud?'Synced':'Local mode'}</div><button className="icon"><Settings size={19}/></button></header><div className="mx-auto max-w-6xl p-5 md:p-8">{children}</div></main>
 </div>
}
