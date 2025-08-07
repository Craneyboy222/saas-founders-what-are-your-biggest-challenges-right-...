import { useState, useEffect } from 'react';

export function useTimer(initialValue: number = 0): [number, () => void, () => void] {
  const [time, setTime] = useState<number>(initialValue);
  const [isActive, setIsActive] = useState<boolean>(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setTime((time) => time + 1);
      }, 1000);
    } else if (!isActive && time !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, time]);

  const start = () => setIsActive(true);
  const stop = () => setIsActive(false);

  return [time, start, stop];
}