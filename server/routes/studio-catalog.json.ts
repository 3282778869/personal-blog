import {directory,byPath} from '~/data/navigation'
import {stages,kinds} from '~/data/studio'

export default defineEventHandler(()=>({
 kinds,stages,
 entries:directory.filter(d=>!d.hidden&&d.path!=='/').map(({title,text,path,parent})=>({
  title,text,path,group:parent==='/'?'栏目':byPath.get(parent)!.title
 }))
}))
