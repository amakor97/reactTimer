import type { TimerList } from "../types/TimerList";
import { useState, useEffect } from "react";
import { readTimers } from "../services/timerService";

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
        setTimerList(() => ({ timers: [], loading: false, error: String(error) }));
      }
    };

    void fetchTimers();
  }, []);

  return {timers: timerList.timers, loading: timerList.loading, error: timerList.error};
}
