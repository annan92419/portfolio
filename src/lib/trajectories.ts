export type Point = [number, number];
export type Agent = {
  observed: Point[];
  futures: Point[][];
  focal: boolean;
  color: string;
};

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rotate([x, y]: Point, theta: number): Point {
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  return [x * c - y * s, x * s + y * c];
}

type Spec = { start: Point; vel: Point; focal: boolean; color: string };

const SPECS: Spec[] = [
  { start: [40, 330], vel: [30, -9], focal: true, color: "#ff7a59" },
  { start: [90, 80], vel: [28, 14], focal: true, color: "#ffd166" },
  { start: [560, 120], vel: [-26, 10], focal: false, color: "#6b7b8c" },
  { start: [520, 380], vel: [-24, -12], focal: false, color: "#6b7b8c" },
  { start: [300, 410], vel: [4, -26], focal: false, color: "#6b7b8c" },
  { start: [210, 40], vel: [10, 22], focal: false, color: "#6b7b8c" },
];

export function generateScene(seed = 7): {
  width: 600;
  height: 440;
  agents: Agent[];
} {
  const rand = mulberry32(seed);
  const gauss = (mean: number, sd: number) => {
    const u = Math.max(rand(), 1e-12);
    const v = rand();
    return mean + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  const uniform = (lo: number, hi: number) => lo + (hi - lo) * rand();

  const agents: Agent[] = SPECS.map(({ start, vel, focal, color }) => {
    let pos: Point = [start[0], start[1]];
    let v: Point = [vel[0], vel[1]];
    const observed: Point[] = [pos];
    for (let i = 0; i < 7; i++) {
      v = rotate(v, 0.01);
      pos = [pos[0] + v[0], pos[1] + v[1]];
      observed.push(pos);
    }

    const futures: Point[][] = [];
    if (focal) {
      const last = observed[7];
      const prev = observed[6];
      const disp: Point = [last[0] - prev[0], last[1] - prev[1]];
      for (let k = 0; k < 20; k++) {
        const scale = uniform(0.75, 1.2);
        let fv: Point = [disp[0] * scale, disp[1] * scale];
        let p: Point = [last[0], last[1]];
        const path: Point[] = [p];
        for (let i = 0; i < 12; i++) {
          fv = rotate(fv, gauss(0, 0.045));
          p = [p[0] + fv[0], p[1] + fv[1]];
          path.push(p);
        }
        futures.push(path);
      }
    }
    return { observed, futures, focal, color };
  });

  return { width: 600, height: 440, agents };
}

export function toPath(points: Point[]): string {
  return points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
}
