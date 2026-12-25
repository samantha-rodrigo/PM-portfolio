// Half-circle gauge for the estimated score. The dark arc shows the estimated
// range and the needle points at the estimate. Decorative: the same numbers
// are written next to it.
import { SCALE_MAX } from "@/lib/credito/logic";

const CENTER = { x: 160, y: 150 };
const RADIUS = 118;

function pointAt(score: number, radius: number) {
  const angle = Math.PI * (1 - score / SCALE_MAX);
  return `${(CENTER.x + radius * Math.cos(angle)).toFixed(2)} ${(CENTER.y - radius * Math.sin(angle)).toFixed(2)}`;
}

const arc = (from: number, to: number) => `M${pointAt(from, RADIUS)}A${RADIUS} ${RADIUS} 0 0 1 ${pointAt(to, RADIUS)}`;

export default function ScoreGauge({ score, low, high }: { score: number; low: number; high: number }) {
  return (
    <svg viewBox="0 0 320 172" aria-hidden="true" fill="none" className="block w-full max-w-[360px]">
      <path d={arc(0, SCALE_MAX)} className="stroke-ink" strokeWidth="32" strokeLinecap="round" />
      <path d={arc(0, SCALE_MAX)} className="stroke-paper" strokeWidth="27" strokeLinecap="round" />
      <path d={arc(0, score)} className="stroke-live-green" strokeWidth="27" strokeLinecap="round" />
      <path d={arc(low, high)} className="stroke-ink" strokeWidth="7" />
      <path d={`M${CENTER.x} ${CENTER.y}L${pointAt(score, 84)}`} className="stroke-ink" strokeWidth="7" strokeLinecap="round" />
      <circle cx={CENTER.x} cy={CENTER.y} r="13" className="fill-ink" />
    </svg>
  );
}
