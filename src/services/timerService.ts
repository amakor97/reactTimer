import type { Timer } from "../types/Timer";

const lsKey = "reactTimer_timers";
const fetchDelay = 0;

function fetchTimers(): Promise<Timer[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const rawData = window.localStorage.getItem(lsKey);
      if (rawData === null) {
        resolve([]);
        return;
      }

      let data: unknown;
      try {
        data = JSON.parse(rawData);
        if (!Array.isArray(data)) {
          resolve([data as Timer]); // use typeGuard instead of as
          return;
        }
        resolve(data as Timer[]); // use typeGuard instead of as
      } catch (error) {
        if (error instanceof Error) {
          reject(error);
          return;
        }
        reject(new Error("Unknown error: parsing local storage data"));
      }
    }, fetchDelay);
  });
}
