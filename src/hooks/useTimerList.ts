import type { TimerList } from "../types/TimerList";
import { useState, useEffect } from "react";
import { createTimer, readTimers } from "../services/timerService";
import type { Timer } from "../types/Timer";

const initialValue: TimerList = {
  timers: [],
  loading: false,
  error: null
};

function useTimerList() {
  const [timerList, setTimerList] = useState(initialValue);

  useEffect(() => {
    const fetchTimers = async (): Promise<void> => {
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
    };

    void fetchTimers();
  }, []);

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

  return {
    timers: timerList.timers,
    loading: timerList.loading,
    error: timerList.error,
    addTimer
  };
}
