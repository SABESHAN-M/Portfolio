"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * Reacts to OS prefers-reduced-motion using useSyncExternalStore (SSR-safe, no cascading renders).
 */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

/**
 * Animates a number from its previous value to `target` using requestAnimationFrame and easeOutCubic.
 */
export function useCountUp(target, shouldStart, duration = 900) {
  const [value, setValue] = useState(0);
  const currentRef = useRef(0);

  useEffect(() => {
    if (!shouldStart) return;

    const reducedMotion = window.matchMedia(REDUCED_QUERY).matches;
    let rafId = 0;

    if (reducedMotion) {
      rafId = requestAnimationFrame(() => {
        currentRef.current = target;
        setValue(target);
      });
      return () => cancelAnimationFrame(rafId);
    }

    const from = currentRef.current;
    if (from === target) return;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(from + (target - from) * eased);
      currentRef.current = next;
      setValue(next);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, shouldStart, duration]);

  return value;
}
