import { nanoid } from "nanoid";
import type { Timer } from "../types/Timer";

const lsKey = "reactTimer_timers";
const readDelay = 0;
const createDelay = 0;

function delay(operation: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, operation));
}

export async function readTimers(): Promise<Timer[]> {
  await delay(readDelay);
  const rawData = window.localStorage.getItem(lsKey);
  if (rawData === null) {
    return [];
  }

  let data: unknown;
  try {
    data = JSON.parse(rawData);
    if (!Array.isArray(data)) {
      return [data as Timer]; // use typeGuard instead of as
    }
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Unknown error: parsing local storage data", {
      cause: error
    });
  }

  return data as Timer[]; // use typeGuard instead of as
}

export async function createTimer(timerObj: Timer): Promise<Timer> {
  const timerTmpObj = { ...timerObj, id: nanoid() };
  const timersArr = [...(await readTimers()), timerTmpObj];
  timersArr.push(timerTmpObj);
  await delay(createDelay);

  try {
    window.localStorage.setItem(lsKey, JSON.stringify(timersArr));
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Unknown error: saving data to local storage", {
      cause: error
    });
  }

  return timerTmpObj;
}
