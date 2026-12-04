"use client";

import { useId } from "react";

export type FlagId = "uk" | "es" | "catalonia" | "fr" | "it" | "ro" | "dk" | "de" | "pt" | "nl" | "pl" | "se" | "cz" | "gr" | "ru" | "cn" | "arabic";

function Svg({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 60 40" role="img" aria-label={label} focusable="false">
      {children}
    </svg>
  );
}

function UnitedKingdom() {
  const raw = useId().replace(/:/g, "");
  const clip = `uk-${raw}`;
  const saltire = `uk-s-${raw}`;
  return (
    <svg viewBox="0 0 60 30" role="img" aria-label="United Kingdom" focusable="false">
      <defs>
        <clipPath id={clip}>
          <path d="M0,0 h60 v30 h-60 z" />
        </clipPath>
        <clipPath id={saltire}>
          <path d="M30,15 h30 v15 z v-15 h-30 z h-30 v15 z v-15 h30 z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <path d="M0,0 h60 v30 h-60 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="4" clipPath={`url(#${saltire})`} />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}

function Spain() {
  return (
    <Svg label="Spain">
      <rect width="60" height="40" fill="#AA151B" />
      <rect y="10" width="60" height="20" fill="#F1BF00" />
      <g transform="translate(14 13)">
        <path d="M4 1 h6 v7.5 a3 3 0 0 1-6 0 z" fill="#AA151B" />
        <rect x="3.2" y="3.2" width="7.6" height="1.6" fill="#F1BF00" />
        <rect x="5.8" y="3.2" width="1.5" height="6" fill="#F1BF00" />
        <path d="M5 0 h4 l-0.6 1.6 h-2.8 z" fill="#F1BF00" />
      </g>
    </Svg>
  );
}

function Catalonia() {
  const stripes = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <svg viewBox="0 0 60 36" role="img" aria-label="Catalonia" focusable="false">
      {stripes.map((index) => (
        <rect
          key={index}
          y={index * 4}
          width="60"
          height="4"
          fill={index % 2 === 0 ? "#FCDD09" : "#DA121A"}
        />
      ))}
    </svg>
  );
}

function France() {
  return (
    <Svg label="France">
      <rect width="20" height="40" fill="#0055A4" />
      <rect x="20" width="20" height="40" fill="#fff" />
      <rect x="40" width="20" height="40" fill="#EF4135" />
    </Svg>
  );
}

function Italy() {
  return (
    <Svg label="Italy">
      <rect width="20" height="40" fill="#009246" />
      <rect x="20" width="20" height="40" fill="#fff" />
      <rect x="40" width="20" height="40" fill="#CE2B37" />
    </Svg>
  );
}

function Romania() {
  return (
    <Svg label="Romania">
      <rect width="20" height="40" fill="#002B7F" />
      <rect x="20" width="20" height="40" fill="#FCD116" />
      <rect x="40" width="20" height="40" fill="#CE1126" />
    </Svg>
  );
}

function Denmark() {
  return (
    <Svg label="Denmark">
      <rect width="60" height="40" fill="#C60C30" />
      <rect x="16" width="8" height="40" fill="#fff" />
      <rect y="16" width="60" height="8" fill="#fff" />
    </Svg>
  );
}

function Germany() {
  return (
    <Svg label="Germany">
      <rect width="60" height="13.334" fill="#000000" />
      <rect y="13.333" width="60" height="13.334" fill="#DD0000" />
      <rect y="26.667" width="60" height="13.333" fill="#FFCE00" />
    </Svg>
  );
}

function Greece() {
  const stripe = 40 / 9;
  const canton = stripe * 5;
  return (
    <Svg label="Greece">
      <rect width="60" height="40" fill="#0D5EAF" />
      {[1, 3, 5, 7].map((index) => (
        <rect key={index} y={index * stripe} width="60" height={stripe} fill="#fff" />
      ))}
      <rect width={canton} height={canton} fill="#0D5EAF" />
      <rect x={stripe * 2} width={stripe} height={canton} fill="#fff" />
      <rect y={stripe * 2} width={canton} height={stripe} fill="#fff" />
    </Svg>
  );
}

function Sweden() {
  return (
    <Svg label="Sweden">
      <rect width="60" height="40" fill="#006AA7" />
      <rect x="16" width="8" height="40" fill="#FECC00" />
      <rect y="16" width="60" height="8" fill="#FECC00" />
    </Svg>
  );
}

function Czechia() {
  return (
    <Svg label="Czechia">
      <rect width="60" height="20" fill="#FFFFFF" />
      <rect y="20" width="60" height="20" fill="#D7141A" />
      <path d="M0 0 L30 20 L0 40 Z" fill="#11457E" />
    </Svg>
  );
}

function Portugal() {
  return (
    <Svg label="Portugal">
      <rect width="24" height="40" fill="#006600" />
      <rect x="24" width="36" height="40" fill="#FF0000" />
      <circle cx="24" cy="20" r="8" fill="#FFCC00" />
      <path d="M20.7 16.1 h6.6 v5.1 a3.3 3.3 0 0 1-6.6 0 z" fill="#FF0000" stroke="#fff" strokeWidth="0.55" />
      <rect x="20.7" y="16.1" width="6.6" height="2.35" fill="#fff" />
      <rect x="23.55" y="16.1" width="0.9" height="7.3" fill="#003399" />
      <rect x="20.7" y="17.85" width="6.6" height="0.65" fill="#003399" />
    </Svg>
  );
}

function Netherlands() {
  return (
    <Svg label="Netherlands">
      <rect width="60" height="13.334" fill="#AE1C28" />
      <rect y="13.333" width="60" height="13.334" fill="#FFFFFF" />
      <rect y="26.667" width="60" height="13.333" fill="#21468B" />
    </Svg>
  );
}

function Poland() {
  return (
    <Svg label="Poland">
      <rect width="60" height="20" fill="#fff" />
      <rect y="20" width="60" height="20" fill="#DC143C" />
    </Svg>
  );
}

function Russia() {
  return (
    <Svg label="Russia">
      <rect width="60" height="40" fill="#fff" />
      <rect y="13.333" width="60" height="13.334" fill="#0039A6" />
      <rect y="26.667" width="60" height="13.333" fill="#D52B1E" />
    </Svg>
  );
}

function starPoints(cx: number, cy: number, r: number, angle: number) {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? r : r * 0.382;
    const a = angle + (i * Math.PI) / 5;
    pts.push(`${(cx + radius * Math.cos(a)).toFixed(2)},${(cy + radius * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

function China() {
  const small: [number, number][] = [[20, 4], [24, 8], [24, 14], [20, 18]];
  return (
    <Svg label="China">
      <rect width="60" height="40" fill="#EE1C25" />
      <polygon points={starPoints(10, 10, 6, -Math.PI / 2)} fill="#FFFF00" />
      {small.map(([x, y]) => (
        <polygon key={`${x}-${y}`} points={starPoints(x, y, 2, Math.atan2(10 - y, 10 - x))} fill="#FFFF00" />
      ))}
    </Svg>
  );
}

// Arabic is not one country's language: a neutral language tile, not a national flag (FlagId "arabic", like "catalonia").
function ArabicLanguage() {
  return (
    <Svg label="Arabic">
      <rect width="60" height="40" fill="#1F6F5C" />
      <text x="30" y="28" textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff">ع</text>
    </Svg>
  );
}

const FLAGS: Record<FlagId, () => React.JSX.Element> = {
  uk: UnitedKingdom,
  es: Spain,
  catalonia: Catalonia,
  fr: France,
  it: Italy,
  ro: Romania,
  dk: Denmark,
  de: Germany,
  pt: Portugal,
  nl: Netherlands,
  pl: Poland,
  se: Sweden,
  cz: Czechia,
  gr: Greece,
  ru: Russia,
  cn: China,
  arabic: ArabicLanguage,
};

export function Flag({ id }: { id: FlagId }) {
  const Mark = FLAGS[id];
  return (
    <span className="flag-frame">
      <Mark />
    </span>
  );
}
