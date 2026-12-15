import {WorkModel} from "./Illustrations";
import {clampProgress} from "./progress";
import React from "react";
import {Link, useLocation} from "react-router-dom";
const ProductContext = ({product}) => (
  <a
    className="product-context"
    href={product.url}
    target="_blank"
    rel="noreferrer noopener"
  >
    <span className="product-context__media">
      <img src={product.images[0].src} alt={product.images[0].alt} />
      <img src={product.images[1].src} alt={product.images[1].alt} />
    </span>
    <span className="product-context__copy">
      <strong>{product.name}</strong>
      <small>{product.focus}</small>
    </span>
    <span className="product-context__arrow" aria-hidden="true">
      ↗
    </span>
  </a>
);

export const resolveTimelineProgress = ({top, height, viewportHeight}) => {
  const safeViewportHeight = Math.max(viewportHeight || 0, 1);
  const safeHeight = Math.max(height || 0, 1);
  const startLine = safeViewportHeight * 0.1;
  const travel = Math.max(safeHeight - safeViewportHeight * 0.4, 1);
  const progress = clampProgress((startLine - top) / travel);

  return {
    progress,
    opacity: clampProgress(progress / 0.1)
  };
};

const useTimelineProgress = (timelineRef, reducedMotion, index) => {
  React.useLayoutEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) {
      return undefined;
    }

    const settle = () => {
      timeline.style.setProperty("--timeline-progress", "1");
      timeline.style.setProperty("--timeline-opacity", "1");
    };

    if (reducedMotion) {
      settle();
      return undefined;
    }

    let animationFrame = null;
    let ticking = false;

    const update = () => {
      const rect = timeline.getBoundingClientRect();
      const motion = resolveTimelineProgress({
        top: rect.top,
        height: rect.height,
        viewportHeight: window.innerHeight
      });
      timeline.style.setProperty(
        "--timeline-progress",
        motion.progress.toFixed(4)
      );
      timeline.style.setProperty(
        "--timeline-opacity",
        motion.opacity.toFixed(4)
      );
    };

    const scheduleUpdate = () => {
      if (ticking) {
        return;
      }
      ticking = true;
      animationFrame = window.requestAnimationFrame(() => {
        ticking = false;
        animationFrame = null;
        update();
      });
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, {passive: true});
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [reducedMotion, timelineRef, index]);
};

const ExperiencePage = ({copy, experiencesData, reducedMotion}) => {
  const timelineRef = React.useRef(null);
  const requested = useLocation().hash.slice(1);
  const index = Math.max(
    0,
    experiencesData.findIndex(job => job.company.toLowerCase() === requested)
  );
  const experience = experiencesData[index];
  useTimelineProgress(timelineRef, reducedMotion, index);

  return (
    <div className="experience-page route-page">
      <header className="experience-intro" data-reveal>
        <span className="route-kicker">{copy.experience.kicker}</span>
        <h1 tabIndex="-1">{copy.experience.title}</h1>
        <nav aria-label={copy.experience.timelineLabel}>
          {experiencesData.map((job, i) => (
            <Link
              key={job.company}
              aria-current={i === index ? "page" : undefined}
              to={"/experience#" + job.company.toLowerCase()}
            >
              <span>0{i + 1}</span>
              {job.company}
            </Link>
          ))}
        </nav>
        <code>{copy.experience.route}</code>
      </header>

      <section
        className="work-chronicle"
        aria-label={copy.experience.timelineLabel}
        ref={timelineRef}
      >
        <div className="work-chronicle__beam" aria-hidden="true">
          <span />
        </div>
        <article
          className="chronicle-entry"
          id={experience.company.toLowerCase()}
          key={`${experience.company}-${experience.period}`}
        >
          <div className="chronicle-entry__rail" aria-hidden="true">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <i />
          </div>
          <header className="chronicle-entry__identity">
            <WorkModel parcel={experience.company === "Otoparcasan"} />
            {experience.type && <p>{experience.type}</p>}
            <h2>{experience.company}</h2>
            <strong>{experience.role}</strong>
            <time>{experience.period}</time>
            {experience.workplace && <small>{experience.workplace}</small>}
          </header>
          <div className="chronicle-entry__record">
            <p className="chronicle-entry__summary">{experience.summary}</p>
            {experience.context && (
              <p className="work-context">{experience.context}</p>
            )}
            {experience.collaboration && (
              <p className="mobiqu-note">{experience.collaboration}</p>
            )}
            {experience.caseStudy && (
              <details className="work-case">
                <summary>{experience.caseStudy.title}</summary>
                <p>{experience.caseStudy.body}</p>
              </details>
            )}
            {experience.products && (
              <div className="chronicle-entry__products">
                <div>
                  {experience.products.map(product => (
                    <ProductContext product={product} key={product.id} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>
      </section>
    </div>
  );
};
export default ExperiencePage;
