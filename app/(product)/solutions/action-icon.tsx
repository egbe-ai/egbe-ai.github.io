// One line illustration per action. Titles and descriptions carry the meaning.
const artwork = {
  search: <><path d="M5 10h29M5 18h16M5 26h11" /><circle cx="29" cy="27" r="10" fill="#eef0ff"/><path d="m36 34 7 7" stroke="#fb571c" strokeWidth="4"/></>,
  talk: <><path d="M4 13a5 5 0 0 1 5-5h19a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H14l-7 6v-6a5 5 0 0 1-3-5Z" fill="#eef0ff"/><path d="M18 24a5 5 0 0 1 5-5h15a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5v6l-7-6h-8a5 5 0 0 1-5-5Z" fill="white"/><path d="M25 28h11" stroke="#fb571c" /></>,
  answers: <><path d="M8 8v22q0 6 6 6h5M8 15q0 6 6 6h5"/><circle cx="8" cy="8" r="4" fill="white"/><path d="M25 16h16M25 22h11" /><path d="m25 35 5 5 12-12" stroke="#fb571c" strokeWidth="3.5"/></>,
  reply: <><path d="M5 8h31v21H18l-9 7v-7H5Z" fill="#eef0ff"/><path d="M12 15h17M12 21h8"/><path d="m32 31-6 5 6 5m-6-5h10q6 0 6-7" stroke="#fb571c"/></>,
  check: <><rect x="7" y="6" width="28" height="36" rx="4" fill="#eef0ff"/><path d="M14 15h14M14 22h10M14 29h5"/><path d="m24 32 6 6 13-16" stroke="#fb571c" strokeWidth="3.5"/></>,
  write: <><path d="m30 11 7-7 7 7-7 7" fill="#fff1e9" stroke="#fb571c"/><path d="M30 11 10 31 7 41l10-3 20-20ZM10 31l7 7" fill="#eef0ff"/><path d="M24 41h17" /></>,
  question: <><path d="M7 9h31v22H20l-9 7v-7H7Z" fill="#eef0ff"/><path d="M19 17a4 4 0 1 1 6 3.5q-2 1-2 3M23 27h.1" stroke="#fb571c"/></>,
  draft: <><rect x="7" y="5" width="31" height="38" rx="4" fill="#eef0ff"/><path d="M14 15h17M14 22h12M14 29h8"/><path d="m33 26-9 10 5 4 10-10 3-7Z" stroke="#fb571c" fill="#fff1e9"/></>,
  inbox: <><path d="M8 28V12h30v16M4 28h12l3 5h10l3-5h12v12H4Z" fill="#eef0ff"/><path d="M24 5v19m-6-6 6 6 6-6" stroke="#fb571c"/></>,
  link: <><path d="M22 14l5-5a9 9 0 0 1 13 13l-6 6M26 34l-5 5A9 9 0 0 1 8 26l6-6"/><path d="m16 32 16-16" stroke="#fb571c" strokeWidth="3.5"/></>,
  bars: <><path d="M6 38h36M10 31V21h6v10M23 31V15h6v16" fill="#eef0ff"/><path d="M36 31V8h6v23" stroke="#fb571c" fill="#fff1e9"/></>,
  decide: <><path d="M6 24h9q9 0 9-9t9-9h8m-6-4 6 4-6 5M6 24h9q9 0 9 9t9 9h8" /><circle cx="8" cy="24" r="4" fill="#eef0ff"/><path d="m35 36 7 7m0-7-7 7" stroke="#fb571c"/></>,
  site: <><rect x="4" y="7" width="40" height="32" rx="5" fill="#eef0ff"/><path d="M4 16h40M10 11.5h.2m5 0h.2M11 23h18M11 29h10"/><path d="m29 26 13 6-6 2 4 7-3 2-4-7-4 4Z" stroke="#fb571c" fill="#fff1e9"/></>,
  target: <><circle cx="22" cy="26" r="18" fill="#eef0ff"/><circle cx="22" cy="26" r="10" fill="white"/><circle cx="22" cy="26" r="2"/><path d="M22 26 36 12V8l7-5v6h3l-6 5-5-1" stroke="#fb571c" fill="#fff1e9"/></>,
  account: <><rect x="4" y="8" width="38" height="30" rx="5" fill="#eef0ff"/><circle cx="16" cy="20" r="4" fill="white"/><path d="M9 31q7-11 14 0m3-14h9m-9 6h6"/><path d="m29 35 5 5 11-12" stroke="#fb571c" strokeWidth="3.5"/></>,
  ad: <><path d="M5 18h10l23-9v28l-23-9H5Zm10 0v10m-5 0 4 12h6l-4-12" fill="#eef0ff"/><path d="M43 19v8M21 7l2 4m5 25 2 4" stroke="#fb571c"/></>,
  pause: <><rect x="4" y="6" width="33" height="31" rx="5" fill="#eef0ff"/><path d="M11 15h18M11 22h11M11 29h7"/><circle cx="34" cy="33" r="11" fill="white"/><path d="M31 29v8m6-8v8" stroke="#fb571c" strokeWidth="3.4"/></>,
  wallet: <><path d="M6 16v-3q0-3 4-4l22-5v9M6 14h35v26H10q-4 0-4-4Z" fill="#eef0ff"/><path d="M44 22H32a5 5 0 0 0 0 10h12Z" stroke="#fb571c" fill="#fff1e9"/><circle cx="33" cy="27" r="1" stroke="#fb571c"/></>,
  trend: <><path d="M6 6v34h36M12 30l9-10 7 5L42 9" /><path d="M32 9h10v10" stroke="#fb571c"/><circle cx="21" cy="20" r="3" fill="#eef0ff"/></>,
  compare: <><rect x="5" y="5" width="23" height="29" rx="3" fill="#eef0ff"/><path d="M11 13h11M11 20h5"/><rect x="20" y="15" width="23" height="28" rx="3" fill="white"/><path d="M26 23h11m-11 7h7m-7 6h9" stroke="#fb571c"/></>,
  people: <><circle cx="17" cy="16" r="8" fill="#eef0ff"/><path d="M3 39c0-17 28-17 28 0Z" fill="#eef0ff"/><path d="M30 10a7 7 0 1 1 0 14m3 4q11 0 11 11h-7" stroke="#fb571c"/></>,
  funnel: <><path d="M5 8h38L28 26v12l-8 4V26Z" fill="#eef0ff"/><path d="M13 18h22M19 25h10" /><path d="m34 34 3 4 8-10" stroke="#fb571c" strokeWidth="3.5"/></>,
  photo: <><rect x="4" y="7" width="40" height="34" rx="5"/><path d="m5 34 12-14 8 9 6-5 12 11v2l-3 4H8l-3-3Z" fill="#eef0ff"/><circle cx="33" cy="16" r="4" stroke="#fb571c" fill="#fff1e9"/></>,
  film: <><rect x="4" y="8" width="40" height="32" rx="5" fill="#eef0ff"/><path d="M4 15h40M4 33h40M13 8v7m11-7v7m11-7v7M13 33v7m11-7v7m11-7v7"/><path d="m20 19 9 5-9 5Z" stroke="#fb571c" fill="#fff1e9"/></>,
  video: <><rect x="5" y="12" width="26" height="25" rx="5" fill="#eef0ff"/><path d="m31 20 12-6v21l-12-6"/><circle cx="14" cy="21" r="3" fill="#fb571c" stroke="#fb571c"/></>,
  tools: <><path d="m15 12-10 12 10 12m18-24 10 12-10 12"/><path d="M28 6 20 42" stroke="#fb571c" strokeWidth="3.5"/></>,
  map: <><path d="M4 12l13-6 14 6 13-6v30l-13 6-14-6-13 6Zm13-6v30m14-24v30" fill="#eef0ff"/><path d="M29 26q-8-9-8-14a8 8 0 0 1 16 0q0 5-8 14Z" fill="white" stroke="#fb571c"/><circle cx="29" cy="12" r="2" stroke="#fb571c"/></>,
  time: <><rect x="5" y="9" width="35" height="32" rx="5" fill="#eef0ff"/><path d="M5 18h35M14 5v8M31 5v8M12 24h7m-7 7h4"/><circle cx="33" cy="33" r="11" fill="white"/><path d="M33 27v7l5 2" stroke="#fb571c"/></>,
  quote: <><path d="M5 7h38v27H24l-10 8v-8H5Z" fill="#eef0ff"/><path d="M20 15q-6 2-6 9h6v-5h-5m18-4q-6 2-6 9h6v-5h-5" stroke="#fb571c"/></>,
  route: <><circle cx="9" cy="36" r="5" fill="#eef0ff"/><path d="M14 36h17a6 6 0 0 0 0-12H15a6 6 0 0 1 0-12h14"/><path d="M33 21V4l11 5-11 5" stroke="#fb571c" fill="#fff1e9"/></>,
};

export type Illustration = keyof typeof artwork;

export function ActionIcon({ name }: { name: Illustration }) {
  return (
    <svg width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="currentColor"
      strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {artwork[name]}
    </svg>
  );
}
