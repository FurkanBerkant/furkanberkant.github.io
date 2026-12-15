import React from "react";

// Gilt edges and a shared projection echo the three layers on the cover.
export function BookReel() {
  return (
    <svg className="book-reel" viewBox="0 0 82 66" aria-hidden="true">
      <defs>
        <linearGradient id="paper">
          <stop stopColor="#ad834b" />
          <stop offset=".32" stopColor="#ffebbf" />
          <stop offset="1" stopColor="#cd9b62" />
        </linearGradient>
        <linearGradient id="brass" x2=".8" y2=".85">
          <stop stopColor="#f8d488" />
          <stop offset=".38" stopColor="#fff0ca" />
          <stop offset=".6" stopColor="#c29458" />
          <stop offset="1" stopColor="#ffdc96" />
        </linearGradient>
      </defs>
      <g strokeLinejoin="round" strokeWidth="1.25">
        <path
          d="M6 35 51 24 75 36 74 50 30 63 6 51Z"
          fill="#0a2523"
          stroke="#599489"
        />
        <path d="m6 35 24 12 45-11-24-13Z" fill="#157568" stroke="#8fcbb3" />
        <path d="M31 50 73 39Q70 44 73 48L31 60Z" fill="url(#paper)" />
        <path d="M32 54 68 44M32 57 71 46" stroke="#674621" opacity=".6" />
        <path d="M11 41v10m3-8v10m11-5v10" stroke="#efc881" />
        <path d="M48 49v12l4-4 3 2V47" fill="#c26d3f" />
      </g>
      <g transform="translate(40 24) rotate(-13)">
        <circle cy="4" r="21" fill="#152c2a" stroke="#d9b776" />
        <path
          d="M0 23Q23 25 34 9"
          stroke="#efc782"
          strokeWidth="5"
          fill="none"
        />
        <path
          d="M0 23Q23 25 34 9"
          stroke="#614a28"
          strokeWidth="2"
          strokeDasharray="1 3"
          fill="none"
        />
        <g className="spool">
          <circle r="21" fill="url(#brass)" stroke="#9e7644" />
          <circle r="18.75" fill="none" stroke="#72522b" strokeWidth=".8" />
          <circle r="2.8" fill="#133a35" />
          {Array.from({length: 5}, (_, i) => (
            <circle
              key={i}
              transform={`rotate(${72 * i})`}
              cy="-11.5"
              r="5.1"
              fill="#10332f"
              stroke="#a37538"
            />
          ))}
        </g>
      </g>
    </svg>
  );
}

// An orthographic miniature of a route above a city, or a parcel on a hub.
function block(x, y, w, d, h, key) {
  const a = (x - y) * 0.87,
    b = (x + y) * 0.5;
  const u = w * 0.87,
    v = d * 0.87;
  return (
    <g
      key={key}
      transform={`translate(${a} ${b - h})`}
      strokeWidth=".8"
      stroke="#65a698"
      strokeLinejoin="round"
    >
      <path
        d={`M0 0 l${u} ${w / 2} -${v} ${d / 2} -${u} -${w / 2}Z`}
        fill="url(#roof)"
      />
      <path
        d={`M${-v} ${d / 2} l${u} ${w / 2}v${h}l${-u} -${w / 2}Z`}
        fill="#175b55"
      />
      <path
        d={`M${u} ${w / 2}l-${v} ${d / 2}v${h}l${v} -${d / 2}Z`}
        fill="#082f2e"
      />
    </g>
  );
}
const buildings = [
  [12, 12, 22, 24, 12],
  [40, 12, 12, 23, 21],
  [91, 14, 15, 15, 18],
  [110, 14, 16, 15, 26],
  [14, 44, 37, 19, 8],
  [14, 69, 21, 22, 14],
  [14, 100, 21, 19, 10],
  [44, 99, 20, 20, 8],
  [94, 68, 30, 18, 11],
  [96, 92, 11, 19, 19],
  [114, 93, 10, 18, 24]
];
export function WorkModel({parcel}) {
  return (
    <svg className="work-model" viewBox="-140 -33 280 212" aria-hidden="true">
      <defs>
        <linearGradient id="roof" x2="1" y2=".45">
          <stop stopColor="#458e80" />
          <stop offset="1" stopColor="#1c554e" />
        </linearGradient>
        <linearGradient id="metal" x2=".65" y2=".85">
          <stop stopColor="#905b32" />
          <stop offset=".3" stopColor="#ffe4ae" />
          <stop offset=".64" stopColor="#d1a568" />
          <stop offset="1" stopColor="#ffeac4" />
        </linearGradient>
        <linearGradient id="street">
          <stop stopColor="#18443e" />
          <stop offset=".58" stopColor="#0c2927" />
          <stop offset="1" stopColor="#0b3833" />
        </linearGradient>
        <pattern
          id="cadastral"
          patternUnits="userSpaceOnUse"
          width="14"
          height="14"
          patternTransform="matrix(.87 .5 -.87 .5 0 0)"
        >
          <path
            d="M0 14V0H14"
            stroke="#a9cfb8"
            strokeOpacity=".38"
            strokeWidth=".85"
            fill="none"
          />
        </pattern>
      </defs>
      <g stroke="currentColor" fill="none" opacity=".33">
        <ellipse rx="136" ry="77" cy="76" strokeDasharray="1 5" />
        <path d="M-129 0 137 153M-129 153 137 0M0 155V170" />
        <path d="M-110 13h9m-4-5v10m210 104h9m-4-5v10" />
      </g>
      {[13, 6, 0].map(y => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path
            d="M-118 69v4q0 3 5 6L-6 140q6 4 12 0l107-61q5-3 5-6v-4"
            stroke="#5a9588"
            fill="#041819"
          />
          <path
            d="M-6 2q6-4 12 0l107 61q10 6 0 12L6 136q-6 4-12 0l-107-61q-10-6 0-12Z"
            fill="url(#street)"
            stroke={y === 6 ? "#dbb77b" : "#64ab9b"}
            strokeWidth="1.4"
          />
        </g>
      ))}
      <path d="M0 3 114 69 0 135-114 69Z" fill="url(#cadastral)" />
      {parcel ? (
        <g>
          <g fill="none" stroke="#fad89e" strokeWidth="2">
            <path d="M-85 69 0 117 85 69M0 110V81" strokeDasharray="3 3" />
            {[-85, 0, 85].map(x => (
              <ellipse
                key={x}
                cx={x}
                cy={x ? 69 : 117}
                rx="7"
                ry="4"
                fill="#0c5048"
              />
            ))}
          </g>
          {block(37, 37, 64, 64, 57)}
          <path
            d="M-56 12 0-20 56 12 0 44Z"
            fill="url(#metal)"
            stroke="#ffedba"
          />
          <path d="m-32-2 55 32v15l5-6 5 1V25L-22-7Z" fill="#aa7442" />
          <path
            d="M-36 40l-10 2 10 12m17-4 10 13-10-2m-5-19-7 20"
            stroke="#ffdb9e"
            strokeWidth="2.6"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
      ) : (
        <g>
          {buildings.map((b, i) => block(...b, i))}
          <path
            d="M-31 104 -14 94Q-9 91-14 88L-27 81Q-33 77-27 74L13 51Q19 47 24 50L31 54Q35 56 39 54L51 47"
            fill="none"
            stroke="#967039"
            strokeWidth="6"
            opacity=".5"
          />
          <path
            className="route-trace"
            pathLength="1"
            d="M-31 104 -14 94Q-9 91-14 88L-27 81Q-33 77-27 74L13 51Q19 47 24 50L31 54Q35 56 39 54L51 47"
            fill="none"
            stroke="#ffe3a4"
            strokeWidth="2.8"
          />
          <ellipse
            cx="-31"
            cy="104"
            rx="7"
            ry="4"
            fill="#ecbf7f"
            stroke="#fff2c0"
          />
          <ellipse
            cx="51"
            cy="47"
            rx="14"
            ry="7.5"
            stroke="#efc981"
            fill="#203629"
          />
          <ellipse cx="51" cy="47" rx="6" ry="3" fill="#ebbf74" />
          <g className="map-pin">
            <path
              d="M51 42C47 35 27 14 27 0a24 24 0 1 1 48 0c0 14-20 35-24 42Z"
              fill="url(#metal)"
              stroke="#fff0ba"
              strokeWidth="1.4"
            />
            <circle
              cx="51"
              r="12"
              stroke="#ad7e44"
              strokeWidth="2.5"
              fill="#103830"
            />
            <circle cx="51" r="8.7" fill="#07241e" />
          </g>
        </g>
      )}
    </svg>
  );
}

export function Postmark() {
  return (
    <svg
      className="postmark"
      viewBox="0 0 216 128"
      aria-hidden="true"
      stroke="currentColor"
      fill="none"
    >
      <g transform="rotate(-10 150 64)">
        <circle cx="150" cy="64" r="52" strokeWidth="1.8" />
        <circle cx="150" cy="64" r="47" strokeDasharray="2 4" />
        <circle cx="150" cy="64" r="31" />
        <path
          stroke="none"
          id="post-loop"
          d="M111 64a39 39 0 1 1 78 0a39 39 0 1 1-78 0"
        />
        <text
          fill="currentColor"
          stroke="none"
          fontSize="11"
          letterSpacing="2.5"
        >
          <textPath
            href="#post-loop"
            startOffset="25%"
            textAnchor="middle"
            dy="4"
          >
            SAMSUN
          </textPath>
        </text>
        <path d="m128 67 44-17-13 29-10-11 23-18-33 15Z" fill="currentColor" />
        <path d="m139 65 3 12 7-9" />
        <path d="M135 101h30m-23 5h16" />
      </g>
      {[51, 59, 67, 75, 83].map(y => (
        <path key={y} d={`M3 ${y}q14 6 28 0t28 0t28 0t28 0`} />
      ))}
    </svg>
  );
}
