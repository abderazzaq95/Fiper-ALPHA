"use client";

import { useEffect } from "react";

export function ReducedMotionFallback({ onReady }: { onReady: () => void }) {
  useEffect(() => onReady(), [onReady]);

  return (
    <div className="reduced-core" aria-hidden="true">
      <svg viewBox="0 0 720 720" role="presentation">
        <defs>
          <radialGradient id="resolved-core" cx="38%" cy="32%" r="70%">
            <stop offset="0" stopColor="#fff2cb" stopOpacity=".88" />
            <stop offset=".18" stopColor="#8fa2ae" stopOpacity=".28" />
            <stop offset=".62" stopColor="#26313d" stopOpacity=".2" />
            <stop offset="1" stopColor="#070a0e" stopOpacity=".96" />
          </radialGradient>
          <radialGradient id="resolved-halo">
            <stop offset="0" stopColor="#d6aa55" stopOpacity=".24" />
            <stop offset="1" stopColor="#d6aa55" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="360" cy="360" r="250" fill="url(#resolved-halo)" />
        <g fill="none" stroke="#d6aa55" strokeOpacity=".38">
          <ellipse cx="360" cy="360" rx="288" ry="104" />
          <ellipse cx="360" cy="360" rx="262" ry="92" transform="rotate(58 360 360)" />
          <ellipse cx="360" cy="360" rx="236" ry="78" transform="rotate(-48 360 360)" />
        </g>
        <circle cx="360" cy="360" r="132" fill="url(#resolved-core)" stroke="#ecd596" />
        <g fill="none" stroke="#9aafbf" strokeOpacity=".45">
          <ellipse cx="360" cy="360" rx="104" ry="44" transform="rotate(20 360 360)" />
          <ellipse cx="360" cy="360" rx="82" ry="36" transform="rotate(-40 360 360)" />
        </g>
        <text
          x="360"
          y="383"
          fill="#f0d79b"
          fontFamily="ui-monospace, monospace"
          fontSize="72"
          fontWeight="600"
          textAnchor="middle"
        >
          α
        </text>
        {[
          [132, 226, "#58b889"],
          [584, 244, "#778da8"],
          [126, 492, "#c96868"],
          [586, 506, "#d6aa55"],
        ].map(([cx, cy, fill], index) => (
          <g key={index}>
            <path d={`M360 360 L${cx} ${cy}`} stroke={String(fill)} strokeOpacity=".35" />
            <circle cx={Number(cx)} cy={Number(cy)} r="7" fill={String(fill)} />
          </g>
        ))}
      </svg>
    </div>
  );
}

