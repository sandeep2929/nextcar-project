"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { JOURNEY_STEPS, LAPS, type Stage } from "@/lib/content";

const STEP_DURATION = 2200;
const HANDOFF_DELAY = 1400;
const DELIVERY_DURATION = 3200;

/**
 * Drives the single-screen flow: home -> specs -> timeline -> delivery ->
 * thank you. The timeline auto-plays but every milestone stays clickable so
 * the flow can also be inspected step by step.
 */
export function useJourney() {
  const [stage, setStage] = useState<Stage>("home");
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [history, setHistory] = useState<Stage[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  /** Single place where a stage change is recorded, so Back always works. */
  const push = useCallback(
    (next: Stage) => {
      setHistory((trail) => [...trail, stage]);
      setStage(next);
    },
    [stage],
  );

  useEffect(() => {
    if (stage !== "timeline" || !isPlaying) return;

    const isLastStep = stepIndex >= JOURNEY_STEPS.length - 1;
    timer.current = setTimeout(
      () => {
        if (isLastStep) {
          setIsPlaying(false);
          push("delivery");
        } else {
          setStepIndex((index) => index + 1);
        }
      },
      isLastStep ? STEP_DURATION + HANDOFF_DELAY : STEP_DURATION,
    );

    return clearTimer;
  }, [stage, stepIndex, isPlaying, clearTimer, push]);

  useEffect(() => {
    if (stage !== "delivery") return;

    timer.current = setTimeout(() => push("thanks"), DELIVERY_DURATION);
    return clearTimer;
  }, [stage, clearTimer, push]);

  const goTo = useCallback(
    (next: Stage) => {
      if (next === stage) return;
      clearTimer();
      setIsPlaying(next === "timeline");
      if (next === "timeline") setStepIndex(0);
      push(next);
    },
    [stage, clearTimer, push],
  );

  const goBack = useCallback(() => {
    if (history.length === 0) return;
    clearTimer();
    setIsPlaying(false);
    setStage(history[history.length - 1]);
    setHistory((trail) => trail.slice(0, -1));
  }, [history, clearTimer]);

  const selectStep = useCallback(
    (index: number) => {
      clearTimer();
      setIsPlaying(false);
      setStepIndex(Math.max(0, Math.min(index, JOURNEY_STEPS.length - 1)));
    },
    [clearTimer],
  );

  return {
    stage,
    stepIndex,
    isPlaying,
    canGoBack: history.length > 0,
    activeLap: resolveActiveLap(stage, stepIndex),
    goTo,
    goBack,
    selectStep,
  };
}

/** The bottom rail doubles as a progress meter for the whole flow. */
function resolveActiveLap(stage: Stage, stepIndex: number): number {
  const lastLap = LAPS.length - 1;

  switch (stage) {
    case "home":
      return 0;
    case "specs":
    case "pricing":
      return 1;
    case "timeline":
      return Math.min(1 + stepIndex, lastLap);
    default:
      return lastLap;
  }
}
