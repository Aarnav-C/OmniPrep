const buckets=new Map<string,{count:number,end:number}>()
export function limit(key:string,max=6,period=60000,now=Date.now()){
 if(buckets.size>5000)for(const [k,b] of buckets)if(b.end<=now)buckets.delete(k)
 let b=buckets.get(key)
 if(!b||b.end<=now){
 if(buckets.size>10000)return false
 b={count:0,end:now+period}
 buckets.set(key,b)
 }
 return ++b.count<=max
}
