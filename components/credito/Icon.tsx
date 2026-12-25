// Flat drawings for the answers that show a picture.
const ART = {
  personal: (
    <>
      <rect x="4" y="16" width="44" height="26" rx="3" fill="#00875a" />
      <rect x="9" y="10" width="44" height="26" rx="3" fill="#2fae84" />
      <circle cx="31" cy="23" r="8" fill="#fff" />
      <path d="M14 15v16M48 15v16" stroke="#fff" strokeWidth="3" />
    </>
  ),
  device: (
    <>
      <rect x="16" y="4" width="25" height="48" rx="5" fill="#1c1033" />
      <rect x="19" y="9" width="19" height="34" fill="#7fd0ea" />
      <path d="M19 43V32l8-9l11 13v7z" fill="#e0006c" />
      <circle cx="28.5" cy="47.5" r="2" fill="#fff" />
    </>
  ),
  car: (
    <>
      <path d="M12 26L18 13H36L45 26Z" fill="#274b63" />
      <path d="M3 41V29Q3 25 8 25H46Q54 26 54 34V41Z" fill="#ff6b1a" />
      <path d="M28 13V41" stroke="#1c1033" strokeOpacity=".3" strokeWidth="2" />
      <circle cx="15" cy="42" r="7" fill="#1c1033" />
      <circle cx="42" cy="42" r="7" fill="#1c1033" />
      <circle cx="15" cy="42" r="3" fill="#fff" />
      <circle cx="42" cy="42" r="3" fill="#fff" />
    </>
  ),
  home: (
    <>
      <rect x="9" y="24" width="38" height="28" fill="#ffd98a" />
      <path d="M3 27L28 5L53 27Z" fill="#e0006c" />
      <rect x="24" y="34" width="11" height="18" fill="#5b2f1e" />
      <rect x="13" y="31" width="8" height="9" fill="#274b63" />
      <rect x="38" y="31" width="6" height="9" fill="#274b63" />
    </>
  ),
  business: (
    <>
      <rect x="7" y="20" width="42" height="32" fill="#8fd0c9" />
      <rect x="12" y="30" width="17" height="14" fill="#fff" />
      <rect x="34" y="30" width="10" height="22" fill="#1c1033" />
      <path d="M3 8H53L51 22a4 4 0 0 1-9 0a4.5 4.5 0 0 1-9 0a4.5 4.5 0 0 1-10 0a4.5 4.5 0 0 1-9 0a4 4 0 0 1-9 0Z" fill="#e0006c" />
      <path d="M14 8h9v14a4.5 4.5 0 0 1-9 0zM33 8h9v14a4.5 4.5 0 0 1-9 0z" fill="#ffd21f" />
    </>
  ),
  first: (
    <>
      <rect x="3" y="12" width="50" height="33" rx="5" fill="#0b6fb8" />
      <path d="M3 20h50v7H3z" fill="#1c1033" />
      <rect x="9" y="33" width="10" height="7" rx="1.5" fill="#ffd21f" />
      <path d="M34 38h13" stroke="#fff" strokeWidth="3" />
    </>
  ),
  debtFree: (
    <>
      <circle cx="28" cy="28" r="25" fill="#1c1033" />
      <path d="M35 12a17 17 0 1 0 10 24A15 15 0 0 1 35 12Z" fill="#ffd21f" />
      <path d="M41 15l1.5 4l4 1.5l-4 1.5l-1.5 4l-1.5-4l-4-1.5l4-1.5z" fill="#fff" />
    </>
  ),
};

export type IconName = keyof typeof ART;
export const isIcon = (name: string): name is IconName => name in ART;

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 56 56" width="56" height="56" aria-hidden="true">
      {ART[name]}
    </svg>
  );
}
