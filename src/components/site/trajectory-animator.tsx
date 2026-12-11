"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { FigureAgent } from "./trajectory-figure";
import { FIGURE_ARIA_LABEL, INK, NEIGHBOUR } from "./trajectory-constants";


// Loop phases (seconds): observed 1.2, futures 1.6 (40ms stagger), hold 2.5, fade 0.6
const OBSERVED = 1.2;
const FUTURES = 1.6;
const HOLD = 2.5;
const FADE = 0.6;
const STAGGER = 0.04;

type Stage = "final" | "reset" | "observed" | "futures" | "hold" | "fade";

export function TrajectoryAnimator({
  agents,
  className,
}: {
  agents: FigureAgent[];
  className?: string;
}) {
  const reduced = useReducedMotion();
  // First render (SSR + hydration) is the final static frame.
  const [stage, setStage] = useState<Stage>("final");

  useEffect(() => {
    if (reduced) {
      setStage("final");
      return;
    }
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const sequence: [Stage, number][] = [
      ["observed", OBSERVED],
      ["futures", FUTURES],
      ["hold", HOLD],
      ["fade", FADE],
    ];
    const run = (i: number) => {
      if (cancelled) return;
      if (i === 0) {
        setStage("reset");
        // allow the instant reset to paint before drawing begins
        timer = setTimeout(() => {
          setStage("observed");
          timer = setTimeout(() => run(1), OBSERVED * 1000);
        }, 50);
        return;
      }
      const [s, d] = sequence[i];
      setStage(s);
      timer = setTimeout(() => run((i + 1) % sequence.length), d * 1000);
    };
    // Start at hold: the SSR final frame stays visible, then fades, then redraws.
    run(2);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [reduced]);

  const instant = { duration: 0 };
  const observedShown = stage !== "reset";
  const futuresShown = stage === "final" || stage === "futures" || stage === "hold";
  const initial = stage === "final" ? false : undefined;

  let futureIndex = 0;
  return (
    <svg
      viewBox="0 0 600 440"
      role="img"
      aria-label={FIGURE_ARIA_LABEL}
      className={className}
    >
      {agents
        .filter((a) => a.focal)
        .flatMap((a, ai) =>
          a.futurePaths.map((d, i) => {
            const idx = futureIndex++;
            return (
              <motion.path
                key={`f${ai}-${i}`}
                d={d}
                fill="none"
                stroke={a.color}
                strokeWidth={1.4}
                strokeOpacity={0.32}
                strokeLinecap="round"
                initial={initial === false ? false : { pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: futuresShown || stage === "fade" ? 1 : 0,
                  opacity: futuresShown ? 1 : 0,
                }}
                transition={
                  stage === "futures"
                    ? {
                        duration: FUTURES - STAGGER * 19,
                        delay: (idx % 20) * STAGGER,
                        ease: "easeOut",
                      }
                    : stage === "fade"
                      ? { opacity: { duration: FADE, ease: "easeIn" }, pathLength: instant }
                      : instant
                }
              />
            );
          }),
        )}
      {agents.map((a, ai) => {
        const t = stage === "observed" ? { duration: OBSERVED, ease: "easeInOut" as const } : instant;
        return a.focal ? (
          <g key={`o${ai}`}>
            <motion.path
              d={a.observedPath}
              fill="none"
              stroke={INK}
              strokeWidth={2.6}
              strokeLinecap="round"
              initial={initial === false ? false : { pathLength: 0 }}
              animate={{ pathLength: observedShown ? 1 : 0 }}
              transition={t}
            />
            {a.observedDots.map((p, i) => (
              <motion.circle
                key={i}
                cx={p.x.toFixed(1)}
                cy={p.y.toFixed(1)}
                r={2.6}
                fill={INK}
                initial={initial === false ? false : { opacity: 0 }}
                animate={{ opacity: observedShown ? 1 : 0 }}
                transition={
                  stage === "observed"
                    ? { duration: 0.2, delay: (i / (a.observedDots.length - 1)) * OBSERVED }
                    : instant
                }
              />
            ))}
            <motion.circle
              cx={a.last.x.toFixed(1)}
              cy={a.last.y.toFixed(1)}
              r={7}
              fill={a.color}
              initial={initial === false ? false : { opacity: 0 }}
              animate={{ opacity: observedShown ? 1 : 0 }}
              transition={
                stage === "observed" ? { duration: 0.2, delay: OBSERVED } : instant
              }
            />
          </g>
        ) : (
          // Neighbours are dashed; pathLength would override the dash pattern, so fade them in.
          <motion.g
            key={`o${ai}`}
            initial={initial === false ? false : { opacity: 0 }}
            animate={{ opacity: observedShown ? 1 : 0 }}
            transition={stage === "observed" ? { duration: OBSERVED, ease: "easeInOut" } : instant}
          >
            <path
              d={a.observedPath}
              fill="none"
              stroke={NEIGHBOUR}
              strokeWidth={2}
              strokeDasharray="2 5"
              strokeLinecap="round"
            />
            <circle cx={a.last.x.toFixed(1)} cy={a.last.y.toFixed(1)} r={5} fill={NEIGHBOUR} />
          </motion.g>
        );
      })}
    </svg>
  );
}
