import type { CoverKey } from "@/content/site";

// Placeholder project artwork drawn in SVG so the site looks finished before
// real screenshots exist. Swap <Cover> for an <Image> once you have them.
const font = { fontFamily: "var(--font-bricolage)", fontWeight: 800 } as const;

function Tide() {
  return (
    <svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="800" height="520" fill="#2a45ff" />
      <circle cx="660" cy="80" r="220" fill="#1f36d6" />
      <g transform="rotate(-8 300 300)">
        <rect x="190" y="70" width="230" height="470" rx="34" fill="#101319" />
        <rect x="204" y="84" width="202" height="442" rx="24" fill="#eceee8" />
        <text x="222" y="140" fontSize="15" fill="#6b7078" style={{ fontFamily: "var(--font-bricolage)" }}>Good morning, Asha</text>
        <text x="222" y="192" fontSize="42" fill="#101319" style={font}>₹48,290</text>
        <rect x="222" y="216" width="166" height="92" rx="16" fill="#101319" />
        <path d="M236 284c20-30 34 6 54-18s30-6 44-28 26-8 40-22" stroke="#dfff4f" strokeWidth="4" fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <circle cx="238" cy={346 + i * 46} r="14" fill={i % 2 ? "#2a45ff" : "#dfff4f"} />
            <rect x="262" y={338 + i * 46} width="80" height="7" rx="3.5" fill="#101319" />
            <rect x="262" y={351 + i * 46} width="50" height="5" rx="2.5" fill="#b9bdb4" />
            <rect x="356" y={341 + i * 46} width="32" height="8" rx="4" fill="#101319" />
          </g>
        ))}
      </g>
      <g transform="rotate(7 560 300)">
        <rect x="460" y="120" width="230" height="470" rx="34" fill="#101319" />
        <rect x="474" y="134" width="202" height="442" rx="24" fill="#dfff4f" />
        <text x="492" y="196" fontSize="30" fill="#101319" style={font}>Send</text>
        <text x="492" y="228" fontSize="30" fill="#101319" style={font}>money</text>
        <rect x="492" y="258" width="166" height="48" rx="24" fill="#101319" />
        <text x="514" y="289" fontSize="18" fill="#eceee8" style={font}>₹2,500</text>
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <circle key={`${r}${c}`} cx={516 + c * 59} cy={350 + r * 56} r="21" fill="#101319" opacity={0.12 + ((r + c) % 2) * 0.1} />
          )),
        )}
      </g>
    </svg>
  );
}

function Kiln() {
  return (
    <svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="800" height="520" fill="#1d3b2c" />
      <text x="40" y="330" fontSize="330" fill="#274c39" style={{ ...font, fontStretch: "75%" }}>KILN</text>
      <g transform="rotate(-5 300 280)">
        <path d="M210 150h180l14 300H196z" fill="#eadfca" />
        <path d="M210 150h180l-8-34H218z" fill="#d3c6ac" />
        <circle cx="300" cy="270" r="54" fill="#1d3b2c" />
        <path d="M300 236c-20 18-20 50 0 68 20-18 20-50 0-68z" fill="#eadfca" />
        <text x="300" y="372" textAnchor="middle" fontSize="38" fill="#1d3b2c" style={{ ...font, fontStretch: "75%" }}>KILN</text>
        <text x="300" y="398" textAnchor="middle" fontSize="12" fill="#1d3b2c" style={{ fontFamily: "var(--font-bricolage)" }}>clay-fired coffee, 250 g</text>
      </g>
      <g transform="rotate(6 560 300)">
        <rect x="470" y="150" width="190" height="270" rx="6" fill="#e2572f" />
        <circle cx="565" cy="250" r="60" fill="none" stroke="#eadfca" strokeWidth="3" />
        <path d="M565 206c-26 24-26 64 0 88 26-24 26-64 0-88z" fill="#eadfca" />
        <text x="565" y="358" textAnchor="middle" fontSize="20" fill="#eadfca" style={font}>Dark roast</text>
        <text x="565" y="384" textAnchor="middle" fontSize="12" fill="#eadfca" style={{ fontFamily: "var(--font-bricolage)" }}>No. 04</text>
      </g>
    </svg>
  );
}

function Orbit() {
  const bars = [60, 96, 74, 130, 108, 150, 122];
  return (
    <svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="800" height="520" fill="#cfd3c8" />
      <rect x="90" y="70" width="660" height="480" rx="18" fill="#101319" />
      <circle cx="116" cy="94" r="5" fill="#6b7078" />
      <circle cx="134" cy="94" r="5" fill="#6b7078" />
      <circle cx="152" cy="94" r="5" fill="#6b7078" />
      <rect x="90" y="116" width="150" height="434" fill="#181c25" />
      <text x="112" y="158" fontSize="22" fill="#eceee8" style={font}>orbit</text>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="112" y={188 + i * 34} width={i === 1 ? 106 : 70 + ((i * 17) % 30)} height={i === 1 ? 24 : 8} rx={i === 1 ? 6 : 4} fill={i === 1 ? "#2a45ff" : "#3a4150"} transform={i === 1 ? "translate(-6 -8)" : undefined} />
      ))}
      <text x="270" y="166" fontSize="26" fill="#eceee8" style={font}>Deliveries this week</text>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={270 + i * 152} y="190" width="138" height="84" rx="12" fill="#1f2530" />
          <rect x={286 + i * 152} y="206" width="54" height="6" rx="3" fill="#6b7078" />
          <text x={286 + i * 152} y="254" fontSize="30" fill={i === 0 ? "#dfff4f" : "#eceee8"} style={font}>{["1,284", "96%", "38 min"][i]}</text>
        </g>
      ))}
      <rect x="270" y="292" width="442" height="230" rx="12" fill="#1f2530" />
      {bars.map((h, i) => (
        <rect key={i} x={296 + i * 58} y={490 - h} width="34" height={h} rx="6" fill={i === 5 ? "#dfff4f" : "#2a45ff"} />
      ))}
    </svg>
  );
}

function Folk() {
  return (
    <svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="800" height="520" fill="#dfff4f" />
      <g transform="rotate(-9 210 270)">
        <rect x="100" y="100" width="220" height="320" fill="#101319" />
        <circle cx="210" cy="220" r="74" fill="#ff5fa2" />
        <rect x="100" y="220" width="220" height="74" fill="#101319" />
        <text x="116" y="372" fontSize="46" fill="#dfff4f" style={{ ...font, fontStretch: "75%" }}>FOLK</text>
        <text x="116" y="402" fontSize="14" fill="#eceee8" style={{ fontFamily: "var(--font-bricolage)" }}>12 to 14 Dec, riverside</text>
      </g>
      <g transform="rotate(3 410 260)">
        <rect x="300" y="80" width="220" height="320" fill="#ff5fa2" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M300 ${130 + i * 34}c36-24 74 24 110 0s74 24 110 0`} stroke="#101319" strokeWidth="9" fill="none" />
        ))}
        <text x="316" y="372" fontSize="58" fill="#101319" style={{ ...font, fontStretch: "75%" }}>FEST</text>
      </g>
      <g transform="rotate(10 610 280)">
        <rect x="500" y="110" width="220" height="320" fill="#2a45ff" />
        <path d="M610 150l28 78h82l-66 48 26 78-70-48-70 48 26-78-66-48h82z" fill="#dfff4f" />
        <text x="516" y="410" fontSize="34" fill="#eceee8" style={{ ...font, fontStretch: "75%" }}>DAY THREE</text>
      </g>
    </svg>
  );
}

export function Cover({ name }: { name: CoverKey }) {
  if (name === "tide") return <Tide />;
  if (name === "kiln") return <Kiln />;
  if (name === "orbit") return <Orbit />;
  return <Folk />;
}
