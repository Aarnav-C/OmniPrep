import {Provider} from '@/components/workspace'
import {Shell} from '@/components/shell'
export default function Layout({children}:{children:React.ReactNode}){
 return <Provider><Shell>{children}</Shell></Provider>
}
