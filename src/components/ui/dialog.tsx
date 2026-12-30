'use client'
import * as Dialog from '@radix-ui/react-dialog'
import {X} from 'lucide-react'
export function Modal({title,children,close}:{title:string,children:React.ReactNode,close:()=>void}){
 return <Dialog.Root open onOpenChange={v=>{if(!v)close()}}><Dialog.Portal>
 <Dialog.Overlay className="fixed inset-0 z-50 bg-black/30 backdrop-blur-[2px]"/>
 <Dialog.Content aria-describedby={undefined} className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,490px)] bg-white p-6 rounded-2xl max-h-[90dvh] overflow-auto shadow-xl">
 <div className="flex items-center justify-between mb-5"><Dialog.Title className="text-xl font-bold">{title}</Dialog.Title><Dialog.Close aria-label="Close" className="icon"><X/></Dialog.Close></div>{children}
 </Dialog.Content></Dialog.Portal></Dialog.Root>
}
