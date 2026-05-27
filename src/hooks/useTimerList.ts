import type { TimerList } from "../types/TimerList";
import { useState, useEffect } from "react";
import {
  createTimer,
  deleteTimer,
  readTimers,
  updateTimer
} from "../services/timerService";
import type { Timer } from "../types/Timer";

const initialValue: TimerList = {
  timers: [],
  loading: false,
  error: null
};

export function useTimerList() {
  const [timerList, setTimerList] = useState(initialValue);

  useEffect(() => {
    async function fT() {
      await fetchTimers();
    }
    void fT();
  }, []);

  async function fetchTimers(): Promise<void> {
    setTimerList((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const data = await readTimers();
      setTimerList(() => ({ timers: data, loading: false, error: null }));
    } catch (error) {
      setTimerList(() => ({
        timers: [],
        loading: false,
        error: String(error)
      }));
    }
  }

  async function addTimer(timerObj: Timer): Promise<Timer | null> {
    setTimerList((prev) => ({ ...prev, error: null }));

    try {
      const newTimerObj = await createTimer(timerObj);
      setTimerList((prev) => {
        const newTimersArr = [...prev.timers, newTimerObj];
        return { ...prev, timers: newTimersArr, error: null };
      });
      return newTimerObj;
    } catch (error) {
      setTimerList((prev) => ({
        ...prev,
        error: String(error)
      }));
      return null;
    }
  }

  async function renewTimer(
    id: string,
    timerObj: Timer
  ): Promise<Timer | null> {
    setTimerList((prev) => ({ ...prev, error: null }));

    try {
      const newTimerObj = await updateTimer(id, timerObj);

      setTimerList((prev) => {
        const oldTimersArr = prev.timers;
        const newTimersArr = oldTimersArr.map((timer) => {
          if (timer.id === id) {
            return newTimerObj;
          }
          return timer;
        });
        return { ...prev, timers: newTimersArr, error: null };
      });
      return newTimerObj;
    } catch (error) {
      setTimerList((prev) => ({
        ...prev,
        error: String(error)
      }));
      return null;
    }
  }

  async function removeTimer(id: string): Promise<void> {
    setTimerList((prev) => ({ ...prev, error: null }));

    try {
      const newTimersArr = await deleteTimer(id);
      setTimerList((prev) => ({ ...prev, timers: newTimersArr, error: null }));
    } catch (error) {
      setTimerList((prev) => ({
        ...prev,
        error: String(error)
      }));
    }
  }

  return {
    timers: timerList.timers,
    loading: timerList.loading,
    error: timerList.error,
    fetchTimers,
    addTimer,
    renewTimer,
    removeTimer
  };
}
