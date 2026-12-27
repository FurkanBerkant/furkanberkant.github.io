import React from "react";
import {Link} from "react-router-dom";
import {
  Dial,
  IndexLinks,
  LayerLink,
  SamsunTime,
  sections as pages
} from "./Opening";
import {approach, makeProjector} from "./discProjection";

import {technologies, technologyEvidence} from "./portfolioData";
import {technologyEvidenceTr} from "./portfolioData.tr";

import {BookReel} from "./Illustrations";
import {OrbitDial} from "./OrbitDial";
const compactPlates = [
  "/images/stack/compact-0.webp",
  "/images/stack/compact-1.webp",
  "/images/stack/compact-2.webp"
];

const words = {
  tr: [
    [
      "Comodif",
      "Java Backend · Eki 2023 – Şub 2026",
      "AracımCepte için Spring Boot ile araç takip servisleri geliştirdim. Bir API’nin yanıt süresini paralel veri yükleme ve önbellekleme ile kısalttım.",
      "Deneyimlerimi incele"
    ],
    [
      "ReelShelf",
      "Kişisel proje  ·  Java 17  ·  2026",
      "Filmleri ve kitapları tek bir arşivde topladım. Spring Boot API’sinde her kullanıcının yalnızca kendi koleksiyonlarına erişmesini sağladım.",
      "Projeleri keşfet"
    ],
    [
      "Java & Spring Boot",
      "Backend  ·  Veri  ·  Dağıtım",
      "Servislerde JPA ve Hibernate ile veri erişimini yönettim. PostgreSQL sorgularını iyileştirdim ve Helm ile uygulamaları Kubernetes’e dağıttım.",
      "Tüm teknolojileri gör"
    ]
  ],
  en: [
    [
      "Comodif",
      "Java Backend · Oct 2023 – Feb 2026",
      "I built vehicle tracking services for AracımCepte with Spring Boot. I reduced response time on a REST endpoint by running independent queries in parallel.",
      "View experience"
    ],
    [
      "ReelShelf",
      "Personal project  ·  Java 17  ·  2026",
      "I connected my film and book library to TMDb and Google Books. My Spring Boot API checks that each collection belongs to the signed-in user.",
      "Explore projects"
    ],
    [
      "Java & Spring Boot",
      "Backend  ·  Data  ·  Delivery",
      "I worked with JPA and Hibernate, optimized PostgreSQL queries and deployed services to Kubernetes using Helm.",
      "Explore the stack"
    ]
  ]
};
export default function DiscTour({
  Icon,
  copy,
  language,
  reducedMotion,
  profileData: p,
  parts,
  initialPage,
  selected,
  setSelected,
  positionRef
}) {
  const [page, setPage] = React.useState(initialPage);
  const interactive = page === 3;
  const reset = React.useRef(true);
  React.useLayoutEffect(() => {
    positionRef.current = page;
  }, [positionRef, page]);
  const view = React.useRef(null),
    rail = React.useRef(null),
    stage = React.useRef(null);
  const tr = language === "tr";
  const labels = [
    tr ? "Başlangıç" : "Home",
    ...pages.map(k => copy.navigation[k])
  ];
  const jumps = React.useRef([]);
  const focusAfterScroll = React.useRef(null);
  const start = React.useRef(null);
  React.useLayoutEffect(() => {
    if (focusAfterScroll.current !== page) return;
    focusAfterScroll.current = null;
    (page ? jumps.current[page] : start.current)?.focus({preventScroll: true});
  }, [page]);
  const jump = React.useCallback(
    (n, focus = false) => {
      const dest = Math.min(3, Math.max(0, n));
      const step = rail.current.firstElementChild.offsetHeight;
      if (!step) setPage(dest);
      window.scrollTo({
        top: dest * step,
        behavior: reducedMotion ? "instant" : "smooth"
      });
      if (focus) focusAfterScroll.current = dest;
    },
    [reducedMotion]
  );
  React.useLayoutEffect(() => {
    const frame = view.current;
    const geometry = makeProjector(stage.current, reducedMotion);
    let cursor,
      lastTime = null;
    let request = 0;
    let last = -1;
    const titles = frame.querySelectorAll(".chapter-cue");
    const prevVars = Object.create(null);
    const setVar = (key, value) => {
      const next =
        typeof value === "number" ? value.toFixed(4).replace(/\.?0+$/, "") : value;
      if (prevVars[key] === next) return;
      prevVars[key] = next;
      frame.style.setProperty(key, next);
    };
    const update = (time = performance.now()) => {
      request = 0;
      const step = rail.current.firstElementChild.offsetHeight;
      if (!step) {
        setPage(0);
        cursor = lastTime = undefined;
        last = -1;
        for (const key of [
          "--home-visible",
          "--cover-pose",
          "--text-alpha",
          "--drift",
          "--turn",
          "--docked",
          "--flare",
          "--wine",
          "--dolly",
          "--edge",
          "--rise",
          "--progress"
        ]) {
          delete prevVars[key];
          frame.style.removeProperty(key);
        }
        titles.forEach(title => (title.style.visibility = "hidden"));
        geometry.draw(0);
        return;
      }
      if (reset.current) {
        reset.current = false;
        window.scrollTo({top: positionRef.current * step, behavior: "instant"});
      }
      const value = Math.max(0, Math.min(3, window.scrollY / step));
      const immediate =
        reducedMotion ||
        cursor === undefined ||
        document.documentElement.hasAttribute("data-story");
      cursor = immediate
        ? value
        : approach(
            cursor,
            value,
            lastTime === null ? 1 / 60 : (time - lastTime) / 1000
          );
      lastTime = cursor === value ? null : time;
      if (cursor !== value) scroll();
      const nearest = Math.round(cursor);
      const position = reducedMotion ? nearest : cursor;
      geometry.draw(position);
      const drift = position - nearest;
      setVar("--docked", Math.max(0, Math.min(1, (position - 2.933) * 15)));
      const pulse = Math.sin(Math.PI * position) ** 2;
      const reveal = Math.min(1, Math.abs(drift) * 2.46);
      // The incoming title crosses the outgoing one while the camera turns.
      titles.forEach((node, index) => {
        const distance = position - (index + 1);
        const from = Math.max(0, Math.min(1, (distance + 0.74) / 0.26));
        const to = Math.max(0, Math.min(1, (0.52 - distance) / 0.26));
        const ease = from * from * (3 - 2 * from);
        const exit = to * to * (3 - 2 * to);
        const opacity = String(ease * exit);
        if (node.style.opacity !== opacity) node.style.opacity = opacity;
        const transform =
          "translateY(" +
          ((1 - ease) * (index === 0 ? 46 : 123) - (1 - exit) * 123).toFixed(2) +
          "%)";
        if (node.style.transform !== transform) node.style.transform = transform;
        const visibility = from * to === 0 ? "hidden" : "visible";
        if (node.style.visibility !== visibility)
          node.style.visibility = visibility;
      });
      setVar("--home-visible", Math.max(0, 1 - position * 3.1));

      // Complete the move to the centred camera before React swaps the text.
      const travel = Math.max(0, Math.min(1, (position - 0.06) / 0.43));
      setVar("--cover-pose", 1 - travel * travel * (3 - 2 * travel));
      setVar("--dolly", 1 + pulse * 0.135);
      setVar("--flare", pulse);
      setVar("--wine", Math.max(0, 1 - Math.abs(position - 2) * 1.5));
      setVar("--edge", (100 * reveal).toFixed(2) + "%");
      setVar(
        "--rise",
        ((drift < 0 ? 1 : -1) * reveal * 42).toFixed(2) + "px"
      );
      setVar("--text-alpha", Math.max(0, 1 - Math.pow(reveal, 2)));
      setVar("--drift", (-42 * drift).toFixed(2) + "px");
      setVar("--turn", (-position * 70).toFixed(2) + "deg");
      setVar("--progress", position / 3);
      if (nearest !== last) {
        setPage(nearest);
        last = nearest;
      }
    };
    function scroll() {
      if (!request) request = window.requestAnimationFrame(update);
    }
    window.addEventListener("scroll", scroll, {passive: true});
    window.addEventListener("resize", scroll);
    update();
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      window.cancelAnimationFrame(request);
      geometry.dispose();
    };
  }, [reducedMotion, positionRef]);
  React.useEffect(() => {
    function key(e) {
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.defaultPrevented ||
        window.innerHeight < 605 ||
        document.querySelector('.theme-chooser [aria-expanded="true"]')
      )
        return;
      if (e.target.closest?.("textarea,input,select,[contenteditable]")) return;
      const keys = {
        ArrowDown: page + 1,
        PageDown: page + 1,
        ArrowUp: page - 1,
        PageUp: page - 1,
        Home: 0,
        End: 3,
        Escape: 0
      };
      if (Object.prototype.hasOwnProperty.call(keys, e.key)) {
        e.preventDefault();
        jump(keys[e.key], true);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [page, jump]);
  const current = words[language][page - 1];
  const evidence = tr ? technologyEvidenceTr : technologyEvidence;
  const hint = tr
    ? "Halkayı çevir veya bir simgeye dokun"
    : "Spin the dial or tap an icon";
  const next = page === 3 ? 0 : page + 1;
  return (
    <>
      <div className="tour-rail" aria-hidden="true" ref={rail}>
        {labels.map(id => (
          <div key={id} />
        ))}
      </div>
      <div className="tour-window" ref={view} data-step={page}>
        <div className="cover frame">
          <section className="front" aria-labelledby="home-identity">
            <div className="chapter-drum tour-title" aria-hidden="true">
              <div className="chapter-type">
                {labels.slice(1).map((label, i) => (
                  <div key={i} className="chapter-cue">
                    <span>{label}</span>
                    <sup>0{i + 1}</sup>
                  </div>
                ))}
              </div>
            </div>
            <div className="identity tour-text" hidden={!!page}>
              <h1 id={page ? undefined : "home-identity"} tabIndex="-1">
                <span>Berkant</span> <em>Kubat</em>
              </h1>
              <p className="intro-role">{copy.home.role}</p>
            </div>
            {!page && (
              <div className="home-directory">
                <IndexLinks copy={copy} Icon={Icon} />
                <Link className="shelf-note tour-text" to="/projects#reelshelf">
                  <BookReel />
                  <span>
                    <strong>ReelShelf</strong>
                    <small>
                      {tr
                        ? "Film ve kitap arşivim"
                        : "My film and book library"}
                    </small>
                  </span>
                  <Icon name="arrow" size={16} />
                </Link>
              </div>
            )}
            {page > 0 && (
              <React.Fragment key={page}>
                <div className="tour-title tour-active">
                  <button className="tour-back" onClick={() => jump(0, true)}>
                    <Icon name="next" size={15} />
                    Berkant Kubat
                  </button>
                  <h1 id="home-identity" tabIndex="-1">
                    {labels[page]}
                  </h1>
                </div>
                <article className="tour-info tour-text">
                  <div
                    aria-live={interactive ? "polite" : undefined}
                    aria-atomic="true"
                  >
                    <h2>
                      {interactive ? technologies[selected].name : current[0]}
                    </h2>
                    <small>{interactive ? hint : current[1]}</small>
                    <p>{interactive ? evidence[selected] : current[2]}</p>
                  </div>
                  <Link
                    className="tour-link"
                    to={
                      "/" +
                      pages[page - 1] +
                      (interactive ? "#" + selected : "")
                    }
                  >
                    {current[3]}
                    <Icon name="arrow" size={18} />
                  </Link>
                </article>
              </React.Fragment>
            )}
            <div className="assembly tour-device" ref={stage}>
              <Dial />
              <div className="plates" aria-hidden="true">
                {[2, 1, 0].map(i => (
                  <picture key={i}>
                    <source
                      media="(max-width: 720px) and (max-resolution: 3dppx)"
                      srcSet={compactPlates[i]}
                    />
                    <img
                      className={"slab slab-" + i}
                      src={parts[i]}
                      alt=""
                      draggable="false"
                      width="1320"
                      height="1320"
                    />
                  </picture>
                ))}
              </div>
              <div className="film" aria-hidden="true" />
              {!page &&
                pages.map((id, i) => (
                  <LayerLink
                    key={id}
                    index={i}
                    label={i ? labels[i + 1] : copy.home.workLink}
                  />
                ))}
              {interactive && (
                <OrbitDial
                  reducedMotion={reducedMotion}
                  selected={selected}
                  onSelect={setSelected}
                  tr={tr}
                />
              )}
              {page > 0 && !interactive && (
                <Link
                  className="screen-link"
                  aria-label={current[3]}
                  to={"/" + pages[page - 1]}
                  tabIndex="-1"
                />
              )}
            </div>
          </section>
          <nav
            className="tour-controls"
            aria-label={tr ? "Bölüm önizlemeleri" : "Section previews"}
          >
            <button
              className="tour-prev"
              onClick={() => jump(page - 1, true)}
              disabled={!page}
              aria-label={tr ? "Önceki bölüm" : "Previous section"}
            >
              <Icon name="next" />
            </button>
            <div className="tour-stops">
              {labels.map((label, i) => (
                <button
                  key={i}
                  ref={n => (jumps.current[i] = n)}
                  aria-current={page === i ? "step" : undefined}
                  aria-label={
                    i
                      ? tr
                        ? label + " önizlemesi"
                        : label + " preview"
                      : label
                  }
                  title={label}
                  onClick={() => jump(i)}
                >
                  <i />
                </button>
              ))}
            </div>
            <button
              ref={start}
              className={"tour-next" + (!next ? " return" : "")}
              onClick={() => jump(next, true)}
            >
              {page ? labels[next] : tr ? "Kaydır" : "Scroll"}{" "}
              <Icon name="next" size={17} />
            </button>
            <span role="status" className="tour-announcement">
              {labels[page]}
            </span>
          </nav>
          <footer className="base">
            <nav aria-label={copy.home.profileLinksLabel}>
              <a
                href={p.github}
                id="profile-github-home"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="github" size={17} />
                GitHub
              </a>
              <a
                href={p.linkedin}
                id="profile-linkedin-home"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="linkedin" size={17} />
                LinkedIn
              </a>
              <Link to="/contact">
                <Icon name="mail" size={18} />
                {copy.navigation.contact}
              </Link>
            </nav>
            <SamsunTime />
          </footer>
        </div>
      </div>
    </>
  );
}
