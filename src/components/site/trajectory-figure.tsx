import { generateScene, toPath } from "@/lib/trajectories";
import { TrajectoryAnimator } from "./trajectory-animator";
import { FIGURE_ARIA_LABEL, INK, NEIGHBOUR } from "./trajectory-constants";

export type FigureAgent = {
  focal: boolean;
  color: string;
  observedPath: string;
  observedDots: { x: number; y: number }[];
  last: { x: number; y: number };
  futurePaths: string[];
};


/**
 * Server Component: all trigonometry and string formatting happens here so the
 * client never recomputes it (avoids hydration drift in cos/sin last digits).
 */
export function TrajectoryFigure({
  animated = false,
  className,
}: {
  animated?: boolean;
  className?: string;
}) {
  const scene = generateScene();
  const agents: FigureAgent[] = scene.agents.map((a) => {
    const [lx, ly] = a.observed[a.observed.length - 1];
    return {
      focal: a.focal,
      color: a.color,
      observedPath: toPath(a.observed),
      observedDots: a.observed.map(([x, y]) => ({ x, y })),
      last: { x: lx, y: ly },
      futurePaths: a.futures.map(toPath),
    };
  });

  if (animated) {
    return <TrajectoryAnimator agents={agents} className={className} />;
  }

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
          a.futurePaths.map((d, i) => (
            <path
              key={`f${ai}-${i}`}
              d={d}
              fill="none"
              stroke={a.color}
              strokeWidth={1.4}
              strokeOpacity={0.32}
              strokeLinecap="round"
            />
          )),
        )}
      {agents.map((a, ai) =>
        a.focal ? (
          <g key={`o${ai}`}>
            <path
              d={a.observedPath}
              fill="none"
              stroke={INK}
              strokeWidth={2.6}
              strokeLinecap="round"
            />
            {a.observedDots.map((p, i) => (
              <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={2.6} fill={INK} />
            ))}
            <circle cx={a.last.x.toFixed(1)} cy={a.last.y.toFixed(1)} r={7} fill={a.color} />
          </g>
        ) : (
          <g key={`o${ai}`}>
            <path
              d={a.observedPath}
              fill="none"
              stroke={NEIGHBOUR}
              strokeWidth={2}
              strokeDasharray="2 5"
              strokeLinecap="round"
            />
            <circle cx={a.last.x.toFixed(1)} cy={a.last.y.toFixed(1)} r={5} fill={NEIGHBOUR} />
          </g>
        ),
      )}
    </svg>
  );
}
