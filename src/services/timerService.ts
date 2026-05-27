import { nanoid } from "nanoid";
import type { Timer } from "../types/Timer";

const lsKey = "reactTimer_timers";
const readDelay = 0;
const createDelay = 0;
const updateDelay = 0;
const deleteDelay = 0;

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

export async function updateTimer(id: string, timerObj: Timer): Promise<Timer> {
  const oldTimersArr = await readTimers();
  const oldTimerObj = oldTimersArr.find((timer) => timer.id === id);
  if (typeof oldTimerObj === "undefined") {
    throw new Error(`Unknown id: ${id}`);
  }
  const newTimerObj = { ...oldTimerObj, ...timerObj, id: oldTimerObj.id };

  const newTimersArr = oldTimersArr.map((timer) => {
    if (timer.id === id) {
      return newTimerObj;
    }
    return timer;
  });

  await delay(updateDelay);

  try {
    window.localStorage.setItem(lsKey, JSON.stringify(newTimersArr));
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Unknown error: saving data to local storage", {
      cause: error
    });
  }

  return newTimerObj;
}

export async function deleteTimer(id: string): Promise<Timer[]> {
  const oldTimersArr = await readTimers();
  const timerObjToDelete = oldTimersArr.find((timer) => timer.id === id);
  if (typeof timerObjToDelete === "undefined") {
    throw new Error(`Unknown id: ${id}`);
  }
  const newTimersArr = oldTimersArr.filter((timer) => timer.id !== id);

  await delay(deleteDelay);

  try {
    window.localStorage.setItem(lsKey, JSON.stringify(newTimersArr));
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Unknown error: saving data to local storage", {
      cause: error
    });
  }

  return newTimersArr;
}
