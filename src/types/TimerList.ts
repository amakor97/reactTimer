import type { Timer } from "./Timer"

export type TimerList = {
  timers: Timer[],
  loading: boolean,
  error: string | null
}