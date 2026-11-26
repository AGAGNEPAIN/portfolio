import { useEffect, useState } from "preact/hooks";
import { getStopIndex, subscribeStop } from "./stageStore";

/** Current stop index (0 idea, 1 mockup, 2 prod); re-renders only when it changes. */
export function useStageStop(): number {
  const [stop, setStop] = useState(getStopIndex);
  useEffect(() => {
    setStop(getStopIndex());
    return subscribeStop(setStop);
  }, []);
  return stop;
}
