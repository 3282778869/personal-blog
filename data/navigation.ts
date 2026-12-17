import {stages,tools} from './studio'
import {learningTracks,radarDetails} from './learning-content'
import {posts,skills} from './portfolio-content'

export type Destination={path:string;title:string;parent:string;text:string;hidden?:boolean;date?:string}
const page=(path:string,title:string,parent='/',text='',hidden=false):Destination=>({path,title,parent,text,hidden})
export const directory:Destination[]=[
 page('/','首页',''),
 page('/build','建站指南','/','从需求到上线的十步路线'),
 page('/build/create','创建项目','/build','从当前阶段生成项目路线'),
 ...stages.map(s=>page('/build/'+s.id,s.name,'/build',s.task)),
 page('/tools','开发工具','/','生成文档、配置与检查清单'),
 ...tools.map(t=>page('/tools/'+t.id,t.name,'/tools',t.text)),
 page('/ai-models','AI 模型导航','/tools','对话、编程、绘画和视频工具'),
 page('/knowledge','学习中心','/','查教程、读文章、学习工程实践'),
 page('/learning-guide','编程学习','/knowledge','从服务器基础到网站部署'),
 ...learningTracks.map(t=>page('/learning-guide/'+t.slug,t.name,'/learning-guide',t.description)),
 page('/articles','技术文章','/knowledge','分析开发问题、原因和解决方法'),
 ...posts.map(t=>({...page('/posts/'+t.slug,t.title,'/articles',t.description),date:t.date})),
 page('/tech-radar','技术地图','/knowledge','了解技术用途、取舍和适用场景'),
 ...radarDetails.map(t=>page('/tech-radar/'+t.slug,t.title,'/tech-radar',t.summary)),
 page('/frontend-skills','前端专题','/knowledge','组件、类型、动效和体验验收'),
 ...skills.map(t=>page('/skills/'+t.slug,t.name,'/frontend-skills',t.detail)),
 page('/knowledge/process','软件开发全流程','/knowledge','团队七阶段分工、任务和交付物'),
 page('/cases','项目案例','/','看微信小程序、小游戏和网站如何开发与验收'),
 page('/cases/timememo','拾光岁笺','/cases','TimeMemo 微信小程序的日记、记账、体重趋势、重要日期、日历回顾与 Go 后端'),
 page('/cases/feimao','肥猫开发指南','/cases','Nuxt、Vue 与 Go 的构建、部署和验收'),
 page('/cases/painting','画里寻物','/cases','微信小游戏的关卡设计、触控交互和进度恢复'),
 page('/support','技术支持','/','咨询、工单与服务说明',true),
 page('/support/new','提交问题','/support','免费提交，获取人工技术支持',true),
 page('/support/tickets','我的工单','/support','查询进度、回复和历史记录',true),
 page('/support/pricing','服务与价格','/support','查看普通、加急和专业支持的区别',true),
 page('/workspace','我的项目','/','继续本机项目，管理进度与备份',true),
 page('/about','关于肥猫'),page('/search','全站搜索','/','',true),page('/sitemap','网站地图'),page('/privacy','隐私说明')
]
export const byPath=new Map(directory.map(d=>[d.path,d]))
export const links=(...paths:string[])=>paths.map(p=>byPath.get(p)!)
export const children=(path:string)=>directory.filter(d=>d.parent===path)
export const primary=links('/','/build','/tools','/knowledge','/cases','/support')
export const footers=[
 {title:'建站与工具',items:links('/build','/build/create','/tools','/ai-models','/tools/checklist')},
 {title:'学习资源',items:children('/knowledge')},
 {title:'项目与支持',items:links('/cases','/workspace',...children('/support').map(i=>i.path))},
 {title:'关于网站',items:links('/about','/search','/sitemap','/privacy')}
]
export function trail(path:string){
 const list:Destination[]=[]
 let item=byPath.get(path.replace(/\/$/,'')||'/')
 if(path.startsWith('/support/tickets/'))item=page(path,'工单详情','/support/tickets','',true)
 while(item){list.unshift(item);item=byPath.get(item.parent)}
 return list
}
