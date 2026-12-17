import {inject} from 'vue'
import type { InjectionKey, Ref } from 'vue'
import type { Settings, Ticket } from '~/utils/support'

export type Board = {
  WeekStart: number
  WeeklyUsed: number
  Items: Ticket[]
  Settings: Settings
  Income: number
  Refund: number
  Logs: { At: number; Actor: string; Action: string; ID: string }[]
}
type Desk = {
  board: Readonly<Ref<Board>>
  busy: Ref<boolean>
  search: Ref<string>
  filter: Ref<string>
  settings: Ref<Settings | undefined>
  fast: Ref<number>
  pro: Ref<number>
  until: Ref<string>
  synced: Ref<string>
  syncError: Ref<string>
  incoming: Ref<number>
  refresh: () => void
  save: () => void
  expire: (message:string) => void
}
export const deskKey: InjectionKey<Desk> = Symbol('desk')
export function useDesk() {
  const context = inject(deskKey)
  if (!context) throw new Error('Missing console layout')
  return context
}
