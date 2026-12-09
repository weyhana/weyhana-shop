// Illustrations 3D "dessinées" affichées quand un produit n'a pas d'image (ou si le lien d'image ne marche pas)
export type ArtKind = "casque" | "telephone" | "tablette" | "webcam" | "souris" | "clavier" | "ecran" | "stylo" | "balle" | "accessoire";

const RULES: [ArtKind, RegExp][] = [
  ["stylo", /stylo|crayon|bic\b|marqueur/],
  ["casque", /casque|écouteur|ecouteur|headphone|airpod|headset/],
  ["tablette", /tablette|tablet|ipad|galaxy tab/],
  ["telephone", /téléphone|telephone|phone|iphone|samsung|smartphone|tecno|infinix|xiaomi/],
  ["webcam", /webcam|caméra|camera/],
  ["souris", /souris|mouse/],
  ["clavier", /clavier|keyboard/],
  ["ecran", /écran|ecran|moniteur|monitor|screen/],
  ["balle", /balle|ballon|\bball\b/],
];

// On regarde d'abord le nom du produit, puis la catégorie
export function artKind(categorie: string | null, nom: string): ArtKind {
  for (const text of [nom.toLowerCase(), (categorie ?? "").toLowerCase()]) {
    for (const [kind, re] of RULES) if (re.test(text)) return kind;
  }
  return "accessoire";
}

function Defs() {
  return (
    <defs>
      <linearGradient id="gA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#22e6ff" /><stop offset="1" stopColor="#8b5cff" /></linearGradient>
      <linearGradient id="gB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff2bd6" /><stop offset="1" stopColor="#8b5cff" /></linearGradient>
      <linearGradient id="gC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".55" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></linearGradient>
      <linearGradient id="gD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b2a6b" /><stop offset="1" stopColor="#12113a" /></linearGradient>
      <radialGradient id="gE" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#7df3ff" /><stop offset=".5" stopColor="#3b6bff" /><stop offset="1" stopColor="#1a1060" /></radialGradient>
      <radialGradient id="gF" cx=".35" cy=".3" r=".85"><stop offset="0" stopColor="#f4ff8a" /><stop offset=".55" stopColor="#c8f31d" /><stop offset="1" stopColor="#6aa300" /></radialGradient>
      <clipPath id="ballClip"><circle cx="100" cy="92" r="62" /></clipPath>
      <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" /></filter>
    </defs>
  );
}

export default function ProductArt({ kind, className = "" }: { kind: ArtKind; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={kind}>
      <Defs />
      <ellipse cx="100" cy="178" rx="62" ry="9" fill="#000" opacity=".35" />
      {kind === "casque" && (
        <g>
          <path d="M42 112 C34 40 166 40 158 112" fill="none" stroke="url(#gA)" strokeWidth="14" strokeLinecap="round" />
          <path d="M48 104 C44 56 156 56 152 104" fill="none" stroke="url(#gC)" strokeWidth="4" strokeLinecap="round" opacity=".7" />
          <rect x="26" y="94" width="42" height="68" rx="20" fill="url(#gB)" />
          <rect x="132" y="94" width="42" height="68" rx="20" fill="url(#gB)" />
          <rect x="34" y="104" width="18" height="48" rx="9" fill="url(#gD)" />
          <rect x="148" y="104" width="18" height="48" rx="9" fill="url(#gD)" />
          <rect x="30" y="98" width="14" height="30" rx="7" fill="url(#gC)" />
          <rect x="136" y="98" width="14" height="30" rx="7" fill="url(#gC)" />
          <circle cx="43" cy="128" r="4" fill="#22e6ff" />
          <circle cx="157" cy="128" r="4" fill="#22e6ff" />
        </g>
      )}
      {kind === "telephone" && (
        <g>
          <rect x="62" y="22" width="76" height="148" rx="16" fill="url(#gA)" />
          <rect x="67" y="27" width="66" height="138" rx="12" fill="url(#gD)" />
          <rect x="72" y="40" width="56" height="104" rx="6" fill="url(#gE)" />
          <path d="M72 40 L128 40 L72 104 Z" fill="url(#gC)" opacity=".5" />
          <rect x="88" y="31" width="24" height="5" rx="2.5" fill="#000" opacity=".6" />
          <circle cx="100" cy="155" r="5" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
          <rect x="62" y="22" width="76" height="30" rx="16" fill="url(#gC)" opacity=".35" />
        </g>
      )}
      {kind === "tablette" && (
        <g transform="rotate(-8 100 100)">
          <rect x="34" y="30" width="132" height="136" rx="16" fill="url(#gA)" />
          <rect x="40" y="36" width="120" height="124" rx="11" fill="url(#gD)" />
          <rect x="46" y="44" width="108" height="108" rx="6" fill="url(#gE)" />
          <path d="M46 44 H116 L46 116 Z" fill="url(#gC)" opacity=".5" />
          <circle cx="100" cy="40" r="2.5" fill="#b6ff3b" />
          <rect x="84" y="156" width="32" height="3.5" rx="1.75" fill="#fff" opacity=".6" />
        </g>
      )}
      {kind === "webcam" && (
        <g>
          <path d="M70 172 L130 172 L116 132 L84 132 Z" fill="url(#gB)" />
          <rect x="94" y="120" width="12" height="20" fill="#2b2a6b" />
          <circle cx="100" cy="82" r="58" fill="url(#gA)" />
          <circle cx="100" cy="82" r="44" fill="url(#gD)" />
          <circle cx="100" cy="82" r="32" fill="url(#gE)" />
          <circle cx="100" cy="82" r="14" fill="#0a0830" />
          <ellipse cx="88" cy="68" rx="12" ry="7" fill="#fff" opacity=".55" transform="rotate(-30 88 68)" />
          <circle cx="152" cy="42" r="5" fill="#b6ff3b" />
        </g>
      )}
      {kind === "souris" && (
        <g>
          <path d="M66 96 C66 50 134 50 134 96 L134 132 C134 168 66 168 66 132 Z" fill="url(#gA)" />
          <path d="M72 98 C72 58 128 58 128 98 L128 128 C128 160 72 160 72 128 Z" fill="url(#gD)" opacity=".55" />
          <path d="M100 55 V102 M68 102 H132" stroke="#12113a" strokeWidth="4" fill="none" strokeLinecap="round" />
          <rect x="94" y="68" width="12" height="24" rx="6" fill="#b6ff3b" />
          <ellipse cx="84" cy="78" rx="10" ry="16" fill="url(#gC)" transform="rotate(-18 84 78)" />
          <path d="M100 168 C100 182 140 176 150 186" fill="none" stroke="url(#gB)" strokeWidth="5" strokeLinecap="round" opacity=".0" />
        </g>
      )}
      {kind === "clavier" && (
        <g>
          <rect x="16" y="88" width="168" height="82" rx="14" fill="url(#gA)" />
          <rect x="22" y="94" width="156" height="70" rx="9" fill="url(#gD)" />
          {[0, 1, 2].map((r) =>
            Array.from({ length: 8 }).map((_, i) => (
              <rect key={`${r}-${i}`} x={28 + i * 19} y={100 + r * 15} width="15" height="11" rx="3" fill={(r + i) % 5 === 0 ? "#ff2bd6" : "#d8defe"} opacity=".92" />
            ))
          )}
          <rect x="52" y="146" width="96" height="11" rx="4" fill="#22e6ff" opacity=".9" />
          <rect x="16" y="88" width="168" height="30" rx="14" fill="url(#gC)" opacity=".3" />
        </g>
      )}
      {kind === "ecran" && (
        <g>
          <rect x="94" y="136" width="12" height="24" fill="#2b2a6b" />
          <rect x="62" y="156" width="76" height="11" rx="5.5" fill="url(#gB)" />
          <rect x="18" y="32" width="164" height="108" rx="11" fill="url(#gA)" />
          <rect x="26" y="40" width="148" height="92" rx="6" fill="url(#gE)" />
          <path d="M26 40 H110 L26 108 Z" fill="url(#gC)" opacity=".5" />
          <circle cx="100" cy="136" r="2.5" fill="#b6ff3b" />
        </g>
      )}
      {kind === "stylo" && (
        <g transform="rotate(-38 100 100)">
          <rect x="84" y="14" width="32" height="116" rx="9" fill="url(#gB)" />
          <rect x="84" y="44" width="32" height="9" fill="url(#gA)" />
          <rect x="86" y="18" width="9" height="106" rx="4" fill="url(#gC)" opacity=".6" />
          <rect x="112" y="22" width="7" height="56" rx="3.5" fill="#d8defe" />
          <path d="M84 130 H116 L100 170 Z" fill="#f3e6ff" />
          <path d="M94 158 H106 L100 172 Z" fill="url(#gA)" />
        </g>
      )}
      {kind === "balle" && (
        <g>
          <circle cx="100" cy="92" r="62" fill="url(#gF)" />
          <g clipPath="url(#ballClip)" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".85">
            <path d="M40 52 C84 84 84 124 40 156" />
            <path d="M160 52 C116 84 116 124 160 156" />
          </g>
          <ellipse cx="78" cy="64" rx="18" ry="10" fill="#fff" opacity=".5" transform="rotate(-30 78 64)" />
        </g>
      )}
      {kind === "accessoire" && (
        <g>
          <rect x="60" y="54" width="80" height="92" rx="18" fill="url(#gB)" />
          <rect x="66" y="60" width="68" height="80" rx="13" fill="url(#gD)" />
          <path d="M104 72 L86 104 H100 L94 132 L116 96 H102 Z" fill="#b6ff3b" />
          <rect x="82" y="34" width="12" height="24" rx="3" fill="#cfd6ff" />
          <rect x="106" y="34" width="12" height="24" rx="3" fill="#cfd6ff" />
          <path d="M100 146 C100 176 150 160 150 184" fill="none" stroke="url(#gA)" strokeWidth="6" strokeLinecap="round" />
          <rect x="60" y="54" width="80" height="26" rx="18" fill="url(#gC)" opacity=".35" />
        </g>
      )}
    </svg>
  );
}
