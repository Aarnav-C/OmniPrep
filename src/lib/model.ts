import {z} from "zod"
export const id=z.uuid()
const label=z.string().trim().min(1).max(80)
export const difficulty=z.enum(["Easy","Medium","Hard"])
export const examSchema=z.object({
 id,slug:z.string().regex(/^[a-z0-9-]{1,90}$/),name:label,region:label,category:label,description:z.string().max(400),scoring_scale:label,
 sections_json:z.array(z.object({name:label,topics:z.array(label).min(1).max(30)})).min(1).max(30)
})
const detail=z.string().trim().min(1).max(2000)
const choice=z.int().min(0).max(3)
export const generated=z.object({
 topic:label,prompt:detail,options_json:z.array(z.string().trim().min(1).max(600)).length(4).refine(v=>new Set(v.map(s=>s.toLowerCase())).size===4),
 correct_answer:choice,explanation:detail,hint:detail,steps:z.array(detail).min(1).max(8),breakdown:z.array(detail).length(4)
})
export const questionSchema=generated.extend({id,exam_id:id,section:label,difficulty,source:label})
export const answerSchema=z.object({question_id:id,user_answer:choice.nullable(),flagged:z.boolean(),time_taken_sec:z.int().min(0).max(86400)})
export const sessionSchema=z.object({id,exam_id:id,mode:z.enum(["Timed","Adaptive","Tutor"]),score:z.int().min(0).max(100),time_spent_sec:z.int().min(0).max(86400),completed_at:z.iso.datetime({offset:true}),answers:z.array(answerSchema).min(1).max(100)})
export const cardSchema=z.object({id,exam_id:id,front:z.string().trim().min(1).max(5000),back:z.string().trim().min(1).max(5000),ease_factor:z.number().min(1.3).max(100),interval_days:z.int().min(0).max(36500),repetitions:z.int().nonnegative(),next_review_at:z.iso.datetime({offset:true})})
export const taskSchema=z.object({id,exam_id:id,title:z.string().trim().min(1).max(140),due_date:z.iso.date(),is_completed:z.boolean(),minutes:z.int().min(1).max(600),kind:z.enum(["Practice","Review","Flashcards","Mock exam"])})
export const profileSchema=z.object({full_name:label,target_exam_id:id,target_date:z.iso.date().nullable(),daily_goal:z.int().min(5).max(600),study_streak:z.int().nonnegative()})
export const workspaceSchema=z.object({profile:profileSchema,exams:z.array(examSchema),questions:z.array(questionSchema),sessions:z.array(sessionSchema),cards:z.array(cardSchema),tasks:z.array(taskSchema),demo:z.boolean()})
export const requestSchema=z.object({exam:label,section:label,topic:label,difficulty,count:z.int().min(1).max(5)})
export const createSchema=z.discriminatedUnion("type",[
 z.object({type:z.literal("exam"),value:examSchema}),
 z.object({type:z.literal("questions"),value:z.array(questionSchema).min(1).max(100)}),
 z.object({type:z.literal("tasks"),value:z.array(taskSchema).min(1).max(90)}),
 z.object({type:z.literal("card"),value:cardSchema}),
 z.object({type:z.literal("session"),value:sessionSchema,cards:z.array(cardSchema).max(100)})
])
export const updateSchema=z.discriminatedUnion("type",[
 z.object({type:z.literal("profile"),value:profileSchema}),
 z.object({type:z.literal("exam"),value:examSchema}),
 z.object({type:z.literal("task"),value:taskSchema}),
 z.object({type:z.literal("card"),value:cardSchema}),
 z.object({type:z.literal("session"),value:sessionSchema.pick({id:true,mode:true})})
])
export const deleteSchema=z.object({type:z.enum(["card","task","session","exam","profile"]),id})
export type Change=z.infer<typeof createSchema>|z.infer<typeof updateSchema>|z.infer<typeof deleteSchema>
export type Exam=z.infer<typeof examSchema>
export type Question=z.infer<typeof questionSchema>
export type Session=z.infer<typeof sessionSchema>
export type Task=z.infer<typeof taskSchema>
export type Card=z.infer<typeof cardSchema>
export type Workspace=z.infer<typeof workspaceSchema>
export type Generate=z.infer<typeof requestSchema>
