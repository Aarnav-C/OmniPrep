import {Slot} from '@radix-ui/react-slot'
import {cva,type VariantProps} from 'class-variance-authority'
import {cn} from '@/lib/utils'
import type {ComponentProps} from 'react'
const buttonVariants=cva('inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-colors text-sm disabled:opacity-45 disabled:pointer-events-none whitespace-nowrap',{
 variants:{variant:{default:'bg-[#20201f] hover:bg-[#393835] text-white',outline:'bg-white border border-stone-200 hover:bg-stone-50',accent:'bg-orange-600 hover:bg-orange-700 text-white',ghost:'hover:bg-black/5'},size:{default:'h-11 px-5',sm:'h-9 px-3',icon:'size-9'}},defaultVariants:{variant:'default',size:'default'}
})
export function Button({className,variant,size,asChild,...props}:ComponentProps<'button'>&VariantProps<typeof buttonVariants>&{asChild?:boolean}){
 const Comp=asChild?Slot:'button'
 return <Comp data-slot="button" className={cn(buttonVariants({variant,size,className}))} {...props}/>
}
