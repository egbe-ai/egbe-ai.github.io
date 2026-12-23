import type { SolutionId } from "../../../lib/solutions";
import styles from "./solutions.module.css";

// Illustrative examples from the same fictional plant-care app as the homepage.
const ink = "#22243b";
const blue = "#5266eb";
const muted = "#737990";
const paper = "#ffffff";

function Leaf() {
  return (
    <g>
      <rect x="-15" y="-15" width="30" height="30" rx="9" fill="#ddf6dd" />
      <path d="M-5 5Q-10-5 8-9 10 8-4 6" fill="#399765" />
      <path d="M-8 9 2-1" fill="none" stroke="#22684a" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

function Thread() {
  return (
    <>
      <g transform="translate(49 46) rotate(-5 132 64)">
        <rect width="264" height="128" rx="16" fill={paper} />
        <circle cx="27" cy="27" r="13" fill="#ff642d" />
        <path d="M27 34V20m-6 6 6-6 6 6" stroke={paper} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <text x="47" y="31" fontSize="13" fontWeight="600">r/houseplants</text>
        <text x="148" y="31" fontSize="12" fill={muted}>· 2h ago</text>
        <text x="18" y="63" fontSize="16" fontWeight="600">How do you remember</text>
        <text x="18" y="83" fontSize="16" fontWeight="600">when to water every plant?</text>
        <path d="M20 107h51m13 0h28" stroke="#e2e4ec" strokeWidth="8" strokeLinecap="round" />
      </g>
      <g transform="translate(196 145) rotate(4)">
        <rect width="132" height="40" rx="20" fill="#ff6531" />
        <path d="M29 12 19 20l10 8v-5q10-1 14 5-2-10-14-11Z" fill={paper} />
        <text x="50" y="25" fontSize="14" fontWeight="600" fill={paper}>Draft reply</text>
      </g>
    </>
  );
}

function SearchAd() {
  return (
    <>
      <rect x="68" y="70" width="244" height="117" rx="15" fill={paper} />
      <text x="86" y="110" fontSize="11.5" fontWeight="600">Sponsored</text>
      <text x="153" y="110" fill={muted} fontSize="11.5">sproutlog.app</text>
      <text x="86" y="138" fill="#344bc4" fontSize="16" fontWeight="600">Never miss a watering day</text>
      <path d="M89 153h179m-179 11h130" stroke="#e0e4f0" strokeWidth="5" strokeLinecap="round" />
      <g transform="translate(36 33)">
        <rect width="272" height="48" rx="24" fill={paper} />
        <circle cx="25" cy="23" r="7" stroke={muted} strokeWidth="2" fill="none" />
        <path d="m30 28 5 5" stroke={muted} strokeWidth="2" strokeLinecap="round" />
        <text x="46" y="29" fontSize="15">plant watering app</text>
        <rect x="229" y="5" height="38" width="38" rx="19" fill={blue} />
        <path d="M240 24h15m-6-6 6 6-6 6" fill="none" stroke={paper} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

function AdTrail() {
  return (
    <>
      <g transform="translate(33 35) rotate(-4 72 65)">
        <rect width="143" height="135" rx="15" fill={paper} />
        <g transform="translate(26 23) scale(.7)"><Leaf /></g>
        <text x="44" y="26" fontSize="12" fontWeight="600">Plant care</text>
        <rect x="12" y="43" width="119" height="79" rx="8" fill="#c3ecd9" />
        <circle cx="96" cy="65" r="14" fill="#fff5c3" />
        <path d="M60 106Q27 109 25 68 64 66 60 106" fill="#44a77d" />
        <path d="M65 108Q44 66 77 51 98 88 65 108" fill="#208e6d" />
        <path d="M66 110Q77 75 119 83 105 115 66 110" fill="#64c592" />
        <path d="M46 101h42l-4 21H50Z" fill="#ffad85" />
      </g>
      <path d="M183 64h52q18 0 18 18v12" fill="none" stroke="#25876b" strokeWidth="2" strokeDasharray="4 5" />
      <g transform="translate(174 87) rotate(4 75 50)">
        <rect width="151" height="106" rx="14" fill={paper}/>
        <text x="18" y="27" fontSize="12" fill={muted}>Premium plan</text>
        <text x="17" y="56" fontSize="25" fontWeight="600">$4.99</text>
        <text x="84" y="55" fontSize="12" fill={muted}>/ month</text>
        <rect x="16" y="69" width="119" height="24" rx="12" fill="#218267" />
        <text x="75" y="85" fill={paper} fontWeight="600" fontSize="12" textAnchor="middle">Start trial</text>
      </g>
    </>
  );
}

function Quiz() {
  return (
    <g transform="translate(60 34)">
      <rect width="240" height="152" fill={paper} rx="17" />
      <path d="M22 22h196" stroke="#f4e3db" strokeWidth="5" strokeLinecap="round" />
      <path d="M22 22h111" stroke="#f18552" strokeWidth="5" strokeLinecap="round" />
      <text x="20" y="53" fontSize="16" fontWeight="600">How bright is your room?</text>
      {["Direct sunlight", "Mostly shade"].map((label, i) => (
        <g key={label} transform={`translate(18 ${67 + i * 36})`}>
          <rect width="204" height="30" fill={i ? "#f6f7fa" : "#ffede2"} rx="8"/>
          <circle cx="16" cy="15" r="6" fill={paper} stroke={i ? "#c8ccda" : "#e07348"} strokeWidth={i ? 1 : 4}/>
          <text x="31" y="20" fontSize="13">{label}</text>
        </g>
      ))}
    </g>
  );
}

function Spend() {
  return (
    <>
      <rect x="56" y="38" width="248" height="144" rx="16" fill={paper}/>
      <text x="75" y="65" fontSize="13" fill={muted}>Cost per buyer</text>
      {[70, 61, 77, 50, 56, 38, 31, 40, 23].map((h,i) => (
        <rect key={i} x={75+24*i} y={161-h} width="16" height={h} rx="4" fill={i===8 ? blue : "#b9c3ff"} />
      ))}
      <g transform="translate(209 60) rotate(4)">
        <rect width="112" height="47" rx="13" fill={blue}/>
        <text x="16" y="31" fontWeight="600" fontSize="21" fill={paper}>$12.40</text>
        <path d="m86 17 10 11h-9m9 0v-9" stroke={paper} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </g>
    </>
  );
}

function Channels() {
  return (
    <g transform="translate(56 36)">
      <rect width="248" height="148" rx="16" fill={paper}/>
      <text x="19" y="29" fontSize="13" fill={muted}>Time to first test</text>
      {["Reddit", "Search ads"].map((label,i) => (
        <g key={label} transform={`translate(19 ${56 + i * 47})`}>
          <text fontSize="14" fontWeight="600">{label}</text>
          <text x="210" fontSize="13" fill={muted} textAnchor="end">{i ? "3 days" : "1 day"}</text>
          <rect y="11" width="210" height="9" fill="#eef1f7" rx="4.5"/>
          <rect y="11" width={i ? 180 : 60} height="9" fill={i ? "#7a87e9" : "#2aaf87"} rx="4.5"/>
        </g>
      ))}
    </g>
  );
}

const artwork = {
  "reddit-marketing": [Thread, "#fff3e7", "#ffd2bf"],
  "google-search-ads": [SearchAd, "#eff3ff", "#c3ceff"],
  "competitor-ads": [AdTrail, "#e5faf3", "#a9e5d6"],
  "free-tools": [Quiz, "#fff5e3", "#ffdcc2"],
  "ad-spend": [Spend, "#f2f0ff", "#d0ccff"],
  "channel-research": [Channels, "#eaf8fd", "#b9e8e5"],
} as const;

export function Illustration({ id }: { id: SolutionId }) {
  const [Scene, start, end] = id in artwork ? artwork[id as keyof typeof artwork] : [
    () => <image href={`/solutions/icons/${id}.svg`} x="113" y="42" width="134" height="134" />,
    "#f8f9ff", "#dce1ff",
  ] as const;
  return (
    <svg viewBox="0 0 360 218" className={styles.art} fill={ink} aria-hidden="true">
      <defs>
        <linearGradient id={id + "-bg"} x2=".95" y2="1">
          <stop stopColor={start} /><stop offset="1" stopColor={end} />
        </linearGradient>
        <pattern id={id + "-dots"} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r=".95" fill={ink} opacity=".11" />
        </pattern>
        <filter id={id + "-shadow"} x="-40%" y="-40%" width="180%" height="200%">
          <feDropShadow dx="0" dy="6" stdDeviation="9" floodColor="#25335c" floodOpacity=".13" />
        </filter>
      </defs>
      <rect width="360" height="218" fill={`url(#${id}-bg)`} />
      <rect width="360" height="218" fill={`url(#${id}-dots)`} />
      <g filter={`url(#${id}-shadow)`}><Scene /></g>
    </svg>
  );
}
