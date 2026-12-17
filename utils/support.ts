import { $fetch } from 'ofetch'
export type Settings = {
  Version:number; Fast:number; Pro:number; Weekly:number; Daily:number
  Mode:string; Until:string; Notice:string; Terms:string; Billing:boolean
}
export type Submission = {
  Alias:string; Kind:string; Stage:string; Tool:string; Category:string; Title:string
  Problem:string; Expected:string; Stack:string; Tried:string; Contact:string; Consent:string; Done:string[]
}
export type Note = { At:number; From:string; Text:string }
export type ServiceOrder = {
  Level:string; Status:string; Scope:string; Terms:string; Expires:string; Due:string
  Reason:string; RefundStatus:string; Price:number; Received:number; Refunded:number; Pending:number
  Created:number; Paid:number; Delivered:number
}
export type Ticket = {
  Released?:boolean
  ID:string; Version:number; Created:number; Updated:number; State:string
  Form:Submission; Messages:Note[]|null; Notes:Note[]|null; Orders:ServiceOrder[]|null
}
export const money = (cents:number) => '¥'+Number((cents/100).toFixed(2))
export const when = (time:number|string) => time ? new Date(typeof time==='number'?time*1000:time).toLocaleString('zh-CN',{hour12:false,timeZone:'Asia/Shanghai'}) : '未设定'
export const localDate = (s:string) => s ? new Date(Date.parse(s)+28800000).toISOString().slice(0,16) : ''
export const iso = (s:string) => s ? new Date(s+ (s.length===16?':00':'') + '+08:00').toISOString() : ''
export const expired = (s:string) => !s || Date.parse(s)<=Date.now()
export const activeRefund = (o?:ServiceOrder) => ['待审核','退款中','退款异常'].includes(o?.RefundStatus || '')
export const openOrder = (o?:ServiceOrder) => activeRefund(o)||['待评估','待确认','待付款','待核款','已收款'].includes(o?.Status||'')
export const api = async <T>(path:string,body:object={}):Promise<T> => {
  try {
    return await $fetch<T>('/api/v1/support/'+path, {method:'POST', body, headers:{'X-Feimao':'studio','Content-Type':'application/json'},retry:0,timeout:12000})
  } catch (err:any) {
    throw Object.assign(new Error(err?.data?.error || '连接失败，请保留现有内容并稍后重试。'), {status:err?.response?.status})
  }
}
export function downloadText(name:string,content:string) {
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}))
  link.download=name+'.txt'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),3000)
}
