import React from "react";
import {useSamsunTime} from "./Opening";

// Layered contour lines evoke waves on the Black Sea. No external assets.
const curves = Array.from({length: 46}, (_, i) => {
  const t = i / 45;
  const line = [];
  for (let x = -65; x <= 870; x += 5) {
    const y =
      222 +
      167 * t +
      (32 + 15 * Math.sin(t * 5)) * Math.sin(x * 0.009 + t * 3.7 - 1.42) +
      (16 + 9 * Math.cos(t * 4)) * Math.sin(x * 0.016 - t * 2.96 + 1.3) +
      8 * Math.cos(x * 0.024 + t * 6.7) +
      4 * Math.sin(x * 0.04 + t);
    line.push(x + " " + y.toFixed(1));
  }
  return "M" + line.join(" L");
});

// The same wave profile links the section titles to the Black Sea illustration.
export const Contour = React.memo(function Contour() {
  return (
    <svg
      className="route-contour"
      viewBox="0 0 800 235"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      {Array.from({length: 19}, (_, i) => (
        <path
          key={i}
          d={`M-20 ${195 - 3 * i}C175 ${200 - i * 7} 295 ${43 + i * 12} 470 ${
            80 + 5 * i
          }S678 ${48 + i * 7} 830 ${24 + i * 2}`}
        />
      ))}
    </svg>
  );
});

export default function Coast({reducedMotion, labels}) {
  const {night: localNight} = useSamsunTime();
  const [mode, setMode] = React.useState(1);
  const night = mode === 1 ? localNight : mode === 2;
  const view = React.useRef(null);
  function move(event) {
    if (reducedMotion || event.pointerType === "touch") return;
    const r = view.current.getBoundingClientRect();
    view.current.style.setProperty(
      "--offset",
      ((event.clientX - r.left) / r.width - 0.5) * 6 + "%"
    );
  }
  return (
    <div className="coast-print" data-light={night ? "night" : "day"}>
      <svg
        className="coast"
        viewBox="0 0 800 430"
        ref={view}
        aria-hidden="true"
        onPointerMove={move}
        onPointerLeave={() => view.current.style.removeProperty("--offset")}
      >
        <defs>
          <radialGradient id="sky" cx=".64" cy=".42" r=".68">
            <stop stopColor={night ? "#184358" : "#f4c472"} />
            <stop offset="1" stopColor={night ? "#021515" : "#216364"} />
          </radialGradient>
          <linearGradient id="sunset" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor={night ? "#e9faf2" : "#ffebba"} />
            <stop offset="1" stopColor={night ? "#7bafaf" : "#b58b50"} />
          </linearGradient>
          <linearGradient id="surf">
            <stop stopColor="#3cabab" />
            <stop offset=".37" stopColor="#92d3bd" />
            <stop offset=".65" stopColor="#ffdb93" />
            <stop offset=".88" stopColor="#74c7b1" />
            <stop offset="1" stopColor="#55b3a8" />
          </linearGradient>
          <pattern
            id="skyGrid"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle r="1" cx="12" cy="12" fill="#daefe6" opacity=".26" />
          </pattern>
          <pattern
            id="hatch"
            width="4"
            height="5"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 1H4" stroke="#59451d" strokeOpacity=".24" />
          </pattern>
        </defs>
        <rect width="800" height="430" fill="url(#sky)" />
        <rect width="800" height="430" fill="url(#skyGrid)" />
        <g fill="none" stroke="#f4d797" strokeOpacity=".35">
          {[121, 129, 171, 219].map(r => (
            <circle key={r} r={r} cx="512" cy="189" />
          ))}
          <circle
            cx="512"
            cy="189"
            r="151"
            strokeWidth="7"
            strokeDasharray="1.2 11.45"
          />
          <path d="M0 189H800M512 0V285" strokeDasharray="3 6" />
        </g>
        <circle cx="512" cy="189" r="97" fill="url(#sunset)" />
        {night && (
          <g fill="#407176" opacity=".16">
            <circle cx="469" cy="133" r="12" />
            <circle cx="452" cy="151" r="5" />
            <circle cx="486" cy="146" r="6" />
            <circle cx="529" cy="173" r="18" />
            <circle cx="558" cy="183" r="7" />
          </g>
        )}
        <circle cx="512" cy="189" r="97" fill="url(#hatch)" />
        {night ? (
          <g fill="#ffe3ab">
            {[
              [130, 69],
              [290, 126],
              [721, 115],
              [382, 43],
              [210, 141]
            ].map(([x, y], i) => (
              <path
                key={x}
                transform={`translate(${x} ${y}) scale(${i % 2 ? 0.5 : 1})`}
                d="M0 -9Q0 0 8 0Q0 0 0 9Q0 0 -8 0Q0 0 0 -9"
              />
            ))}
          </g>
        ) : (
          <g
            fill="none"
            stroke="#102e31"
            strokeWidth="3.5"
            strokeLinecap="round"
          >
            <path d="M129 87q14-4 24 10 6-18 21-17M176 62q11-3 17 7 4-13 15-12M229 90q12-3 18 8 5-13 16-11" />
          </g>
        )}
        <g className="beacon" fill="#031917">
          <path d="M-10 203q48-19 110-14l22-14 42 2 8-12 31 7 10 15 27 4 12 15 27 16-5 69H-10Z" />
          <path d="M154 182l8-72h19l9 72ZM156 107h31v7h-31ZM159 90l13-11 12 11Z" />
          <path
            d="M164 92h16v14h-16Z"
            stroke="#041917"
            fill={night ? "#fbd687" : "#fff7cf"}
            strokeWidth="3"
          />
          <path
            d="M164 122l-5 47m9-36h8m-8 17h8"
            stroke="#cfb781"
            strokeWidth="2"
          />
          {night && (
            <path d="M180 96 403 60v77L180 102Z" fill="#ffda8c" opacity=".16" />
          )}
        </g>
        <g className="swell">
          <path d={curves[0] + " L870 440H-65Z"} fill="#041917" />
          {curves.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="url(#surf)"
              strokeWidth={i === 0 ? 2.8 : 1.25}
              opacity={0.94 - i * 0.014}
            />
          ))}
        </g>
        <g stroke="#ffe6b8" opacity=".7" fill="none">
          <path d="M27 42V26H43M757 26H773V42M27 388V404H43M757 404H773V388" />
        </g>
      </svg>
      <div className="coast-settings" role="group" aria-label={labels.skyLabel}>
        <span>{labels.skyLabel}</span>
        {labels.skyModes.map((label, i) => (
          <button
            type="button"
            key={i}
            onClick={() => setMode(i)}
            aria-pressed={mode === i}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
