"use client";

// Eases a number toward its target, for the score and the combi's climb.
import { useEffect, useRef, useState } from "react";

const DURATION = 1300;
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export function useTween(target: number, start = 0) {
  const [value, setValue] = useState(start);
  const current = useRef(start);

  useEffect(() => {
    const from = current.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let began: number | undefined;
    let frame = requestAnimationFrame(function tick(now) {
      began ??= now;
      const t = still ? 1 : Math.min(1, (now - began) / DURATION);
      current.current = from + (target - from) * ease(t);
      setValue(current.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}
