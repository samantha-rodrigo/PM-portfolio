// The minibus that carries the visitor through the quiz and up the mountain.
// Drawn facing right in a 260 x 140 box, wheels touching y = 136.
import styles from "./credito.module.css";

const WINDOWS = [
  { x: 22, head: "#7a4326", shirt: "#ffd21f" },
  { x: 66, head: "#c98a5c", shirt: "#e0006c" },
  { x: 110, head: "#9a5b38", shirt: "#fff" },
];

export function CombiArt() {
  return (
    <>
      <rect x="58" y="4" width="92" height="12" rx="3" fill="#8a4b2a" />
      <rect x="66" y="0" width="34" height="12" rx="3" fill="#00875a" />
      <rect x="104" y="-3" width="28" height="15" rx="3" fill="#ff6b1a" />
      {/* Body: white top, painted stripes, magenta skirt */}
      <path d="M14 118V30Q14 14 30 14H186Q204 14 212 28L232 64Q250 68 250 86V118Z" fill="#fff" />
      <path d="M14 74H237Q250 76 250 88V118H14Z" fill="#e0006c" />
      <path d="M14 74H150Q176 74 190 92T236 118H200Q172 118 158 100T122 84H14Z" fill="#ffd21f" />
      <path d="M14 84H120Q146 84 160 101T196 118H178Q152 118 140 104T108 93H14Z" fill="#ff6b1a" />
      <path d="M14 108H250V118H14Z" fill="#a8004f" />
      {WINDOWS.map(({ x, head, shirt }) => (
        <g key={x}>
          <rect x={x} y="28" width="38" height="34" rx="5" fill="#274b63" />
          <path d={`M${x + 6} 62q0-13 13-13t13 13z`} fill={shirt} />
          <circle cx={x + 19} cy="43" r="8" fill={head} />
          <path d={`M${x + 11} 42a8 8 0 0 1 16 0q-8-5-16 0z`} fill="#1c1033" />
          <path d={`M${x + 27} 28h8l-18 34h-8z`} fill="#fff" opacity=".18" />
        </g>
      ))}
      <path d="M158 28H186Q196 28 201 37L216 62H158Z" fill="#274b63" />
      <path d="M172 62q0-13 13-13t13 13z" fill="#0b6fb8" />
      <circle cx="185" cy="43" r="8" fill="#b5764a" />
      <path d="M177 41a8 8 0 0 1 16 0z" fill="#1c1033" />
      <path d="M154 24V116" stroke="#1c1033" strokeOpacity=".25" strokeWidth="2" />
      <rect x="140" y="70" width="10" height="4" rx="2" fill="#1c1033" />
      <rect x="236" y="82" width="14" height="14" rx="6" fill="#fff6c9" />
      <rect x="228" y="110" width="28" height="10" rx="4" fill="#4a3a66" />
      <rect x="8" y="110" width="18" height="10" rx="4" fill="#4a3a66" />
      <text x="129" y="110" className={styles.sideSign}>
        Av. Puntual
      </text>
      {[58, 200].map((cx) => (
        <g key={cx} transform={`translate(${cx} 116)`}>
          <path d="M-25 2a25 25 0 0 1 50 0z" fill="#5e0030" />
          <g className={styles.wheel}>
            <circle r="20" fill="#1c1033" />
            <circle r="10" fill="#d9d4e6" />
            <path d="M-8 0H8M0-8V8" stroke="#1c1033" strokeWidth="3" />
          </g>
        </g>
      ))}
    </>
  );
}
