type Status = "waiting" | "paused" | "completed";

export type Timer = {
  id: string,
  name: string,
  startTimestamp: number,
  completeTimestamp: number,
  pausable: boolean,
  status: Status,
  style: number,
  sizeX: number,
  sizeY: number
}