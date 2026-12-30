import type {Metadata} from 'next'
import {Toaster} from 'sonner'
import './globals.css'
export const metadata:Metadata={title:{default:'OmniPrep · Your study workspace',template:'%s · OmniPrep'},description:'Prepare for global exams with adaptive practice, timed tests, spaced repetition and a personal study planner.',applicationName:'OmniPrep'}
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>{children}<Toaster position="bottom-center" richColors closeButton/></body></html>
}
