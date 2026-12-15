import React from "react";
import {Link} from "react-router-dom";

export const Seal = () => (
  <svg
    className="seal"
    viewBox="0 0 50 44"
    aria-hidden="true"
    fill="currentColor"
  >
    <path d="M1 12 25 .6 49 12 25 23.4Z" />
    <path d="M1 16.8 25 28.2 49 16.8v5.6L25 33.8 1 22.4Z" />
    <path d="M1 27 25 38.4 49 27v5.6L25 44 1 32.6Z" />
  </svg>
);

export const sections = ["experience", "projects", "technologies"];
export function IndexLinks({copy, Icon}) {
  return (
    <nav className="index-links" aria-label={copy.primaryNavigationLabel}>
      {sections.map((name, i) => (
        <Link key={name} to={"/" + name} data-layer={i} style={{"--i": i}}>
          <span className="row-number">0{i + 1}</span>
          <span className="row-title">
            {name === "experience" ? copy.home.workLink : copy.navigation[name]}
          </span>
          <Icon name="arrow" size={16} />
        </Link>
      ))}
    </nav>
  );
}

export function LayerLink({index, label}) {
  return (
    <Link
      className={"stack-entry stack-entry-" + index}
      to={"/" + sections[index]}
      aria-label={`0${index + 1} ${label}`}
      tabIndex={-1}
      data-layer={index}
    >
      <span className="plate-hit" />
      <span className="plate-tag" aria-hidden="true">
        <svg viewBox="0 0 100 40" preserveAspectRatio="none">
          <path
            d="M0 2 H58 L98 38"
            fill="none"
            stroke="currentColor"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className="tag-button">
          <span>0{index + 1}</span>
        </span>
      </span>
    </Link>
  );
}

const localTime = new Intl.DateTimeFormat("tr-TR", {
  timeZone: "Europe/Istanbul",
  hour: "2-digit",
  minute: "2-digit"
});
export function useSamsunTime() {
  const [time, setTime] = React.useState(() => localTime.format(new Date()));
  React.useEffect(() => {
    let timer;
    function tick() {
      const now = new Date();
      setTime(localTime.format(now));
      timer = window.setTimeout(tick, 60000 - (now.getTime() % 60000));
    }
    tick();
    return () => window.clearTimeout(timer);
  }, []);
  const hour = Number(time.slice(0, 2));
  return {time, night: hour < 6 || hour >= 19};
}
export function SamsunTime({city = "Samsun"}) {
  const {time, night} = useSamsunTime();
  return (
    <span className="samsun-time">
      <svg
        width="28"
        height="21"
        viewBox="0 0 30 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {night ? (
          <path d="M10 12a7 7 0 0 1 3-10 8 8 0 0 0 9 9M22 1v5m-2.5-2.5h5" />
        ) : (
          <path d="M7 13a8 8 0 0 1 16 0" />
        )}
        <path d="M2 14q3 -2 6.5 0t6.5 0 6.5 0 6.5 0M2 19q3 -2 6.5 0t6.5 0 6.5 0 6.5 0" />
      </svg>
      {city} <time dateTime={time}>{time}</time>
    </span>
  );
}
export const Dial = React.memo(function Dial() {
  return (
    <svg
      className="dial"
      viewBox="-350 -350 700 700"
      fill="none"
      aria-hidden="true"
    >
      <circle r="296" strokeWidth=".75" />
      <circle r="258" strokeDasharray="1 7" />
      <circle
        r="331"
        strokeWidth=".65"
        strokeDasharray="155 25 294 181 172 441 293 248"
      />
      <g>
        {Array.from({length: 160}, (_, i) => (
          <path
            key={i}
            transform={"rotate(" + i * 2.25 + ")"}
            d={i % 10 === 0 ? "M0 -299v-16" : "M0 -299v-4"}
            opacity={i % 10 === 0 ? 0.94 : 0.6}
          />
        ))}
      </g>
      {[0, 1, 2, 3].map(i => (
        <path
          key={i}
          d="M-5 -331h10M0 -336v10"
          transform={"rotate(" + i * 90 + ")"}
        />
      ))}
    </svg>
  );
});
