"use client";

import type { CreateTypes, Options } from "canvas-confetti";

const FIREWORKS_DURATION_MS = 3000;
const BURST_INTERVAL_MS = 250;
const BURST_OPTIONS = { spread: 360, startVelocity: 30, ticks: 60 };

interface ConfettiCannon {
  reset: CreateTypes["reset"];
  (options?: Options): Promise<unknown> | null;
}

export function startFireworks(fireworks: ConfettiCannon) {
  const endTime = performance.now() + FIREWORKS_DURATION_MS;
  const burst = () => {
    const timeLeft = endTime - performance.now();
    if (timeLeft <= 0) {
      window.clearInterval(interval);
      return;
    }

    const particleCount = (50 * timeLeft) / FIREWORKS_DURATION_MS;
    for (const leftEdge of [0.1, 0.7]) {
      fireworks({
        ...BURST_OPTIONS,
        origin: { x: leftEdge + Math.random() * 0.2, y: Math.random() - 0.2 },
        particleCount,
      });
    }
  };

  const interval = window.setInterval(burst, BURST_INTERVAL_MS);
  burst();

  return () => {
    window.clearInterval(interval);
    fireworks.reset();
  };
}
