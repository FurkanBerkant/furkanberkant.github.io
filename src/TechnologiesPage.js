import React from "react";
import {useHistory, useLocation} from "react-router-dom";
import {OrbitDial} from "./OrbitDial";
import {technologies} from "./portfolioData";
import frames from "./filmFrames";

// The tour and the index share a URL-addressable selection. Replace, rather
// than push, so Back returns to the tour even after a long spin.
export default function TechnologiesPage({
  copy,
  capabilitiesData,
  reducedMotion,
  technologyEvidenceData,
  tr
}) {
  const history = useHistory();
  const hash = useLocation().hash.slice(1);
  const group = capabilitiesData.find(g => g.technologyIds.includes(hash));
  const selected = group ? hash : "java";
  const current = group || capabilitiesData[0];
  const select = id => {
    if (id !== selected) history.replace("/technologies#" + id);
  };
  const labels = copy.technologies;
  const order = capabilitiesData.flatMap(g => g.technologyIds);
  const advance = step =>
    select(
      order[(order.indexOf(selected) + step + order.length) % order.length]
    );
  const directionButton = (step, label) => (
    <button
      className="tool-step"
      type="button"
      aria-label={label}
      onClick={() => advance(step)}
    >
      <svg
        width="22"
        height="20"
        viewBox="0 0 22 20"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          transform={step === -1 ? "translate(22 0) scale(-1 1)" : undefined}
          d="M2 10h17m-7-7 7 7-7 7"
        />
      </svg>
    </button>
  );
  return (
    <div className="technologies-page route-page">
      <header data-reveal>
        <span className="route-kicker">{labels.kicker}</span>
        <h1 tabIndex="-1">{labels.title}</h1>
      </header>
      <div className="tool-deck">
        <section className="tool-focus" aria-labelledby="active-tool">
          <div className="tool-wheel">
            <img src={frames[120]} alt="" draggable="false" />
            <OrbitDial
              selected={selected}
              onSelect={select}
              tr={tr}
              reducedMotion={reducedMotion}
            />
          </div>
          <div className="tool-readout">
            <div className="tool-selector">
              {directionButton(
                -1,
                tr ? "Önceki teknoloji" : "Previous technology"
              )}
              <div aria-live="polite" aria-atomic="true">
                <small>{current.title}</small>
                <h2 id="active-tool">{technologies[selected].name}</h2>
              </div>
              {directionButton(1, tr ? "Sonraki teknoloji" : "Next technology")}
            </div>
            <p aria-live="polite">{technologyEvidenceData[selected]}</p>
          </div>
        </section>
        <section className="tool-groups" aria-label={labels.explorerLabel}>
          <p>{labels.intro}</p>
          {capabilitiesData.map((g, i) => (
            <section key={g.id} aria-labelledby={"group-" + g.id}>
              <h2 id={"group-" + g.id}>
                <span aria-hidden="true">0{i + 1}</span>
                {g.title}
              </h2>
              <div className="tool-list">
                {g.technologyIds.map(id => (
                  <React.Fragment key={id}>
                    <button
                      type="button"
                      data-tool={id}
                      aria-pressed={id === selected}
                      onClick={() => select(id)}
                    >
                      <img src={technologies[id].icon} alt="" />
                      {technologies[id].name}
                    </button>
                    {id === selected && (
                      <p className="tool-inline" aria-hidden="true">
                        {technologyEvidenceData[id]}
                      </p>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </section>
          ))}
        </section>
      </div>
      <aside className="tool-index">
        <h2>{labels.toolkit}</h2>
        <p>Spring Cloud · JPA/Hibernate · Caffeine · Protobuf</p>
        <p>Git · Maven · Postman · Swagger</p>
      </aside>
    </div>
  );
}
