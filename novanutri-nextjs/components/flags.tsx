"use client";

import { useId } from "react";

export type FlagId = "uk" | "es" | "catalonia" | "fr" | "it" | "ro" | "dk" | "de" | "pt" | "nl" | "pl" | "se" | "cz" | "gr" | "hu" | "bg" | "sk" | "fi" | "hr" | "si" | "ee" | "lv" | "lt" | "mt" | "no" | "is" | "tr" | "al" | "rs" | "ba" | "mk" | "ua" | "in" | "ru" | "cn" | "arabic" | "us";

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

function Hungary() {
  return (
    <Svg label="Hungary">
      <rect width="60" height="13.334" fill="#CD2A3E" />
      <rect y="13.333" width="60" height="13.334" fill="#FFFFFF" />
      <rect y="26.667" width="60" height="13.333" fill="#436F4D" />
    </Svg>
  );
}

function Bulgaria() {
  return (
    <Svg label="Bulgaria">
      <rect width="60" height="13.334" fill="#FFFFFF" />
      <rect y="13.333" width="60" height="13.334" fill="#00966E" />
      <rect y="26.667" width="60" height="13.333" fill="#D62612" />
    </Svg>
  );
}

function Slovakia() {
  return (
    <Svg label="Slovakia">
      <rect width="60" height="13.334" fill="#FFFFFF" />
      <rect y="13.333" width="60" height="13.334" fill="#0B4EA2" />
      <rect y="26.667" width="60" height="13.333" fill="#EE1C25" />
      <path
        d="M4.6 3.6 h14.2 v16.4 c0 6.2 -7.1 10.2 -7.1 10.2 s-7.1 -4 -7.1 -10.2 z"
        fill="#EE1C25"
        stroke="#FFFFFF"
        strokeWidth="0.8"
      />
      <path
        d="M5.8 22.4 c1.8 -2.4 3.6 -2.3 5 0.1 c1.2 -3 3.6 -3.2 5 0 c1.3 -2.3 3.4 -2.2 4.8 0.2 v3.4 c0 2.6 -2.8 4.6 -7.4 4.6 s-7.4 -2 -7.4 -4.6 z"
        fill="#0B4EA2"
      />
      <rect x="10.85" y="6.6" width="1.9" height="14.2" fill="#FFFFFF" />
      <rect x="8.15" y="8.9" width="7.3" height="1.6" fill="#FFFFFF" />
      <rect x="6.9" y="12.2" width="9.8" height="1.7" fill="#FFFFFF" />
    </Svg>
  );
}

function Finland() {
  return (
    <Svg label="Finland">
      <rect width="60" height="40" fill="#FFFFFF" />
      <rect x="16" width="8" height="40" fill="#002F6C" />
      <rect y="16" width="60" height="8" fill="#002F6C" />
    </Svg>
  );
}

function Croatia() {
  const raw = useId().replace(/:/g, "");
  const clip = `hr-${raw}`;
  const cells = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      cells.push(
        <rect
          key={`${row}-${col}`}
          x={23.15 + col * 2.74}
          y={12.15 + row * 2.85}
          width="2.74"
          height="2.85"
          fill={(row + col) % 2 === 0 ? "#FF0000" : "#FFFFFF"}
        />,
      );
    }
  }
  return (
    <Svg label="Croatia">
      <rect width="60" height="13.334" fill="#FF0000" />
      <rect y="13.333" width="60" height="13.334" fill="#FFFFFF" />
      <rect y="26.667" width="60" height="13.333" fill="#171796" />
      <path d="M22.1 6.9 h2.4 v2.5 c0 1.05 -1.2 1.7 -1.2 1.7 s-1.2 -0.65 -1.2 -1.7 z" fill="#003DA5" />
      <path d="M25.2 5.3 h2.4 v2.5 c0 1.05 -1.2 1.7 -1.2 1.7 s-1.2 -0.65 -1.2 -1.7 z" fill="#003DA5" />
      <rect x="25.45" y="5.7" width="1.9" height="0.45" fill="#FFFFFF" />
      <rect x="25.45" y="6.55" width="1.9" height="0.45" fill="#FF0000" />
      <path d="M28.8 4.2 h2.4 v2.7 c0 1.15 -1.2 1.8 -1.2 1.8 s-1.2 -0.65 -1.2 -1.8 z" fill="#C8102E" />
      <path d="M32.4 5.3 h2.4 v2.5 c0 1.05 -1.2 1.7 -1.2 1.7 s-1.2 -0.65 -1.2 -1.7 z" fill="#F7D117" />
      <path d="M35.5 6.9 h2.4 v2.5 c0 1.05 -1.2 1.7 -1.2 1.7 s-1.2 -0.65 -1.2 -1.7 z" fill="#003DA5" />
      <path d="M22.4 10.8 h15.2 v13.6 c0 5.4 -7.6 8.4 -7.6 8.4 s-7.6 -3 -7.6 -8.4 z" fill="#FFFFFF" stroke="#171796" strokeWidth="0.55" />
      <defs>
        <clipPath id={clip}>
          <path d="M23.1 11.4 h13.8 v13 c0 4.9 -6.9 7.7 -6.9 7.7 s-6.9 -2.8 -6.9 -7.7 z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>{cells}</g>
    </Svg>
  );
}

function star6(cx: number, cy: number, r: number) {
  const pts: string[] = [];
  for (let i = 0; i < 12; i++) {
    const radius = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 6;
    pts.push(`${(cx + radius * Math.cos(a)).toFixed(2)},${(cy + radius * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

function Slovenia() {
  return (
    <Svg label="Slovenia">
      <rect width="60" height="13.334" fill="#FFFFFF" />
      <rect y="13.333" width="60" height="13.334" fill="#005DA4" />
      <rect y="26.667" width="60" height="13.333" fill="#ED1C24" />
      <path d="M2.2 1.6 h14 v14.2 c0 5.4 -7 8.2 -7 8.2 s-7 -2.8 -7 -8.2 z" fill="#005DA4" stroke="#FFFFFF" strokeWidth="0.55" />
      <polygon points={star6(9.2, 4.15, 1.45)} fill="#FFDD00" />
      <polygon points={star6(6.35, 6.55, 1.35)} fill="#FFDD00" />
      <polygon points={star6(12.05, 6.55, 1.35)} fill="#FFDD00" />
      <path d="M4.7 17.4 L7.5 11.6 L9.2 14.5 L11.4 9.6 L13.7 17.4 Z" fill="#FFFFFF" />
      <path d="M4.5 18.15 q2.2 -1.15 4.4 0 t4.4 0" fill="none" stroke="#005DA4" strokeWidth="0.75" />
      <path d="M4.5 19.55 q2.2 -1.15 4.4 0 t4.4 0" fill="none" stroke="#FFFFFF" strokeWidth="0.75" />
    </Svg>
  );
}

function Estonia() {
  return (
    <Svg label="Estonia">
      <rect width="60" height="13.334" fill="#0072CE" />
      <rect y="13.333" width="60" height="13.334" fill="#000000" />
      <rect y="26.667" width="60" height="13.333" fill="#FFFFFF" />
    </Svg>
  );
}

function Latvia() {
  return (
    <Svg label="Latvia">
      <rect width="60" height="16" fill="#9E3039" />
      <rect y="16" width="60" height="8" fill="#FFFFFF" />
      <rect y="24" width="60" height="16" fill="#9E3039" />
    </Svg>
  );
}

function Lithuania() {
  return (
    <Svg label="Lithuania">
      <rect width="60" height="13.334" fill="#FDB913" />
      <rect y="13.333" width="60" height="13.334" fill="#006A44" />
      <rect y="26.667" width="60" height="13.333" fill="#C1272D" />
    </Svg>
  );
}

function Malta() {
  return (
    <Svg label="Malta">
      <rect width="30" height="40" fill="#FFFFFF" />
      <rect x="30" width="30" height="40" fill="#CF142B" />
      <path
        d="M6.6 1.4 L13.4 1.4 L11.35 6.2 L12.6 5.6 L17.8 5.4 L17.8 12.6 L12.6 12.4 L11.35 11.8 L13.4 16.8 L6.6 16.8 L8.65 11.8 L7.4 12.4 L2.2 12.6 L2.2 5.4 L7.4 5.6 L8.65 6.2 Z"
        fill="#D0D0D0"
        stroke="#3F3F3F"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="9" r="1.45" fill="none" stroke="#3F3F3F" strokeWidth="0.9" />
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

function Norway() {
  // Nordic cross offset to the hoist. Proportions 6:1:2:1:12 wide and 6:1:2:1:6 high.
  return (
    <Svg label="Norway">
      <rect width="60" height="40" fill="#BA0C2F" />
      <rect x="16.364" width="10.909" height="40" fill="#FFFFFF" />
      <rect y="15" width="60" height="10" fill="#FFFFFF" />
      <rect x="19.091" width="5.455" height="40" fill="#00205B" />
      <rect y="17.5" width="60" height="5" fill="#00205B" />
    </Svg>
  );
}

function Turkey() {
  return (
    <Svg label="Turkey">
      <rect width="60" height="40" fill="#E30A17" />
      <circle cx="21.25" cy="20" r="10" fill="#FFFFFF" />
      <circle cx="23.75" cy="20" r="8" fill="#E30A17" />
      <polygon points={starPoints(28.6, 20, 3.8, -Math.PI / 2)} fill="#FFFFFF" />
    </Svg>
  );
}

function Albania() {
  return (
    <Svg label="Albania">
      <rect width="60" height="40" fill="#E41E20" />
      <g fill="#000000">
        <path d="M28.6 16.8C22 13.2 14 12.6 7 16.2 11.2 17.2 15.8 16.6 19.2 17.6 13.2 19.8 9 24.4 8.4 29.4 14 24.8 19.6 21.6 24.2 19.6 23.2 23.8 23.8 28.4 25.8 33L30 28.8 34.2 33C36.2 28.4 36.8 23.8 35.8 19.6 40.4 21.6 46 24.8 51.6 29.4 51 24.4 46.8 19.8 40.8 17.6 44.2 16.6 48.8 17.2 53 16.2 46 12.6 38 13.2 31.4 16.8Z" />
        <path d="M27.4 15.4C25.4 11.2 21 9.2 17.2 10.6 15.2 11.4 15 13.2 16.8 14.2L13.2 14.6 17.2 15.8C20.2 16.6 24 16.8 27.6 15.6Z" />
        <path d="M32.6 15.4C34.6 11.2 39 9.2 42.8 10.6 44.8 11.4 45 13.2 43.2 14.2L46.8 14.6 42.8 15.8C39.8 16.6 36 16.8 32.4 15.6Z" />
        <path d="M25.8 29.4 22.6 36.6 27.2 31.4 30 37.4 32.8 31.4 37.4 36.6 34.2 29.4Z" />
      </g>
    </Svg>
  );
}

function Iceland() {
  // Nordic cross like Norway. Blue field, white-bordered red cross. Same 6:1:2:1:12 / 6:1:2:1:6 proportions.
  return (
    <Svg label="Iceland">
      <rect width="60" height="40" fill="#02529C" />
      <rect x="16.364" width="10.909" height="40" fill="#FFFFFF" />
      <rect y="15" width="60" height="10" fill="#FFFFFF" />
      <rect x="19.091" width="5.455" height="40" fill="#DC1E35" />
      <rect y="17.5" width="60" height="5" fill="#DC1E35" />
    </Svg>
  );
}

function Serbia() {
  // Horizontal tricolour with a simplified coat of arms, hoist-biased.
  return (
    <Svg label="Serbia">
      <rect width="60" height="13.334" fill="#C6363C" />
      <rect y="13.333" width="60" height="13.334" fill="#0C4076" />
      <rect y="26.667" width="60" height="13.333" fill="#FFFFFF" />
      <path d="M16 8.2 L28 8.2 L28 24.6 L22 28.8 L16 24.6 Z" fill="#C8A44E" />
      <path d="M17.3 9.6 L26.7 9.6 L26.7 23.6 L22 27.2 L17.3 23.6 Z" fill="#C6363C" />
      <path d="M20.5 12.2 h3 v2.2 h2.2 v3 h-2.2 v2.2 h-3 v-2.2 h-2.2 v-3 h2.2 z" fill="#FFFFFF" />
    </Svg>
  );
}

function Bosnia() {
  // 3:2 stylized: blue field, yellow right triangle, white stars along the hypotenuse.
  const hyp: [number, number][] = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8;
    return [42 - t * 24, t * 40];
  });
  return (
    <Svg label="Bosnia and Herzegovina">
      <rect width="60" height="40" fill="#002395" />
      <path d="M18 0 L42 0 L18 40 Z" fill="#FECB00" />
      {hyp.map(([x, y], i) => (
        <polygon key={i} points={starPoints(x, y, 2.2, -Math.PI / 2)} fill="#FFFFFF" />
      ))}
    </Svg>
  );
}

function NorthMacedonia() {
  return (
    <Svg label="North Macedonia">
      <rect width="60" height="40" fill="#D20000" />
      <polygon
        points="30,0 33.2,14.2 60,0 40.5,18 60,20 40.5,22 60,40 33.2,25.8 30,40 26.8,25.8 0,40 19.5,22 0,20 19.5,18 0,0 26.8,14.2"
        fill="#FFE600"
      />
      <circle cx="30" cy="20" r="6.6" fill="#D20000" />
      <circle cx="30" cy="20" r="5.5" fill="#FFE600" />
    </Svg>
  );
}

/** United States: 13 stripes and a simplified star field in the canton. */
function UnitedStates() {
  const stripe = 40 / 13;
  const stars: Array<[number, number]> = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 5; col++) {
      stars.push([2.6 + col * 4.2, 2.2 + row * 4.5]);
    }
  }
  return (
    <svg viewBox="0 0 60 40" role="img" aria-label="United States" focusable="false">
      {Array.from({ length: 13 }, (_, index) => (
        <rect
          key={index}
          y={index * stripe}
          width="60"
          height={stripe}
          fill={index % 2 === 0 ? "#B22234" : "#FFFFFF"}
        />
      ))}
      <rect width="24" height={7 * stripe} fill="#3C3B6E" />
      {stars.map(([cx, cy], index) => (
        <polygon key={index} points={starPoints(cx, cy, 1.05, -Math.PI / 2)} fill="#FFFFFF" />
      ))}
    </svg>
  );
}

function Ukraine() {
  // Equal horizontal bands, blue over yellow.
  return (
    <Svg label="Ukraine">
      <rect width="60" height="20" fill="#0057B7" />
      <rect y="20" width="60" height="20" fill="#FFD700" />
    </Svg>
  );
}

function India() {
  // Horizontal saffron / white / green with a simplified navy chakra.
  const spokes: string[] = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 12;
    const x1 = 30 + 4.4 * Math.cos(a);
    const y1 = 20 + 4.4 * Math.sin(a);
    const x2 = 30 - 4.4 * Math.cos(a);
    const y2 = 20 - 4.4 * Math.sin(a);
    spokes.push(`${x1.toFixed(2)},${y1.toFixed(2)} ${x2.toFixed(2)},${y2.toFixed(2)}`);
  }
  return (
    <Svg label="India">
      <rect width="60" height="13.334" fill="#FF9933" />
      <rect y="13.333" width="60" height="13.334" fill="#FFFFFF" />
      <rect y="26.667" width="60" height="13.333" fill="#138808" />
      <circle cx="30" cy="20" r="5.1" fill="none" stroke="#000080" strokeWidth="0.85" />
      <circle cx="30" cy="20" r="1.05" fill="#000080" />
      {spokes.map((pts, i) => (
        <polyline key={i} points={pts} fill="none" stroke="#000080" strokeWidth="0.45" />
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
  hu: Hungary,
  bg: Bulgaria,
  sk: Slovakia,
  fi: Finland,
  hr: Croatia,
  si: Slovenia,
  ee: Estonia,
  lv: Latvia,
  lt: Lithuania,
  mt: Malta,
  no: Norway,
  is: Iceland,
  tr: Turkey,
  al: Albania,
  rs: Serbia,
  ba: Bosnia,
  mk: NorthMacedonia,
  ua: Ukraine,
  in: India,
  ru: Russia,
  cn: China,
  arabic: ArabicLanguage,
  us: UnitedStates,
};

export function Flag({ id }: { id: FlagId }) {
  const Mark = FLAGS[id];
  return (
    <span className="flag-frame">
      <Mark />
    </span>
  );
}
