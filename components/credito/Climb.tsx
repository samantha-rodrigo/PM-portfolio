// The result as a mountain road: sea level is 0 and the snow is 999. The combi
// stops at the estimate and the yellow stretch is the estimated range.
// Decorative: the same numbers are written next to it.
import { BANDS, SCALE_MAX, type BandId } from "@/lib/credito/logic";
import { CombiArt } from "./Combi";
import styles from "./credito.module.css";

const W = 1200;
const H = 460;
const BAND_COLORS: Record<BandId, string> = {
  veryLow: "#f3cf86",
  low: "#eaa63f",
  fair: "#c5bd45",
  good: "#6fb75c",
  excellent: "#2f9d78",
};

const roadX = (score: number) => 40 + (score / SCALE_MAX) * (W - 80);
function roadY(score: number) {
  const t = score / SCALE_MAX;
  return 388 - 250 * (t + 0.04 * Math.sin(4 * Math.PI * t));
}

function road(from: number, to: number) {
  const points: string[] = [];
  for (let s = from; s < to; s += 12) points.push(`${roadX(s).toFixed(1)} ${roadY(s).toFixed(1)}`);
  points.push(`${roadX(to).toFixed(1)} ${roadY(to).toFixed(1)}`);
  return `M${points.join("L")}`;
}

const SLICES: { id: BandId; from: number; to: number }[] = BANDS.map((band, index) => ({ ...band, to: BANDS[index + 1]?.from ?? SCALE_MAX }));

export default function Climb({
  score,
  low,
  high,
  today,
  names,
}: {
  score: number;
  low: number;
  high: number;
  // Where the combi was before trying any changes, if it has moved.
  today?: { score: number; label: string };
  names: Record<BandId, string>;
}) {
  const at = Math.min(SCALE_MAX - 1, Math.max(1, score));
  const tilt = (Math.atan2(roadY(at + 6) - roadY(at - 6), roadX(at + 6) - roadX(at - 6)) * 180) / Math.PI;

  return (
    <div aria-hidden="true" className={styles.climb} style={{ "--at": roadX(at) / W } as React.CSSProperties}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice">
        {/* Snowy range far behind */}
        <path d="M380 460L610 250L700 310L830 130L930 214L1060 70L1200 200V460Z" fill="#8f86c9" />
        <path d="M830 130L930 214L1060 70L1200 200V460H960Z" fill="#776db6" opacity=".55" />
        <path d="M830 130L802 168L818 164L832 176L846 162L860 166Z" fill="#fff" />
        <path d="M1060 70L1020 122L1040 116L1058 134L1076 112L1104 122Z" fill="#fff" />
        <path d="M610 250L586 278L604 274L616 284L632 270Z" fill="#fff" />
        {/* Sea on the left */}
        <path d="M0 372H320V460H0Z" fill="#1f9fc4" />
        <path d="M20 386h60M120 380h44" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" />
        {SLICES.map(({ id, from, to }) => (
          <g key={id}>
            <path
              d={`${road(from, to)}V${H}H${from === 0 ? 0 : roadX(from)}${from === 0 ? `V${roadY(0)}` : ""}Z`}
              fill={BAND_COLORS[id]}
            />
            {to === SCALE_MAX && <path d={`M${roadX(to) - 1} ${roadY(to)}H${W}V${H}H${roadX(to) - 1}Z`} fill={BAND_COLORS[id]} />}
            <text x={(roadX(from) + roadX(to)) / 2} y={H - 18} className={styles.bandName}>
              {names[id]}
            </text>
          </g>
        ))}
        <path d={`${road(0, SCALE_MAX)}H${W}`} fill="none" stroke="#3b2b57" strokeWidth="22" strokeLinejoin="round" />
        <path d={road(low, high)} fill="none" stroke="#ffd21f" strokeWidth="22" />
        <path d={`${road(0, SCALE_MAX)}H${W}`} fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="16 16" />
        {SLICES.slice(1).map(({ id, from }) => (
          <g key={id} transform={`translate(${roadX(from)} ${roadY(from) + 14})`}>
            <path d="M0 0V26" stroke="#1c1033" strokeWidth="4" />
            <rect x="-27" y="20" width="54" height="28" rx="5" fill="#1c1033" />
            <text y="41" className={styles.milestone}>
              {from}
            </text>
          </g>
        ))}
        {today && (
          <g transform={`translate(${roadX(today.score)} ${roadY(today.score) - 8})`}>
            <path d="M0 0V-64" stroke="#1c1033" strokeWidth="4" />
            <path d="M0 -66h78l-12 15l12 15h-78z" fill="#fff" />
            <text x="8" y="-45" className={styles.flag}>
              {today.label}
            </text>
          </g>
        )}
        <g transform={`translate(${roadX(at)} ${roadY(at) - 7}) rotate(${tilt}) scale(.62) translate(-129 -136)`}>
          <CombiArt />
        </g>
      </svg>
    </div>
  );
}
