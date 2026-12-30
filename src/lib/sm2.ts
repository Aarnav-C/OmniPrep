import type {Card} from './model'
export function sm2(card:Card,quality:0|1|2|3|4|5,now=new Date()):Card{
 const repetitions=quality<3?0:card.repetitions+1
 const interval_days=repetitions<=1?1:repetitions===2?6:Math.min(36500,Math.round(card.interval_days*card.ease_factor))
 const miss=5-quality
 const ease_factor=Math.max(1.3,Number((card.ease_factor+.1-miss*(.08+miss*.02)).toFixed(2)))
 const next=new Date(now)
 next.setDate(next.getDate()+interval_days)
 return {...card,repetitions,interval_days,ease_factor,next_review_at:next.toISOString()}
}
