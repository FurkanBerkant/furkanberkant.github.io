import {clampProgress} from "./progress";
import React from "react";
import {Icon} from "./PortfolioUI";

export const resolveProjectPerspective = ({
  top,
  height,
  viewportHeight,
  viewportWidth
}) => {
  const safeViewportHeight = Math.max(viewportHeight || 0, 1);
  const safeHeight = Math.max(height || 0, 1);
  const compact = viewportWidth <= 768;
  const progress = clampProgress(
    (safeViewportHeight - top) / (safeHeight + safeViewportHeight)
  );
  const rotate = (1 - progress) * (compact ? 6 : 10);
  const scaleStart = compact ? 0.96 : 0.94;
  const shiftStart = compact ? 18 : 30;
  const shift = shiftStart * (1 - progress);

  return {
    progress,
    tilt: `${rotate.toFixed(2)}deg`,
    scale: (scaleStart + progress * (1 - scaleStart)).toFixed(4),
    shift: `${shift.toFixed(2)}px`,
    galleryShift: `${(shift * 0.35).toFixed(2)}px`,
    opacity: "1"
  };
};

const useProjectPerspective = (stageRef, reducedMotion) => {
  React.useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return undefined;
    }

    const setRestingState = () => {
      stage.style.setProperty("--project-progress", "1");
      stage.style.setProperty("--project-tilt", "0deg");
      stage.style.setProperty("--project-scale", "1");
      stage.style.setProperty("--project-shift", "0px");
      stage.style.setProperty("--project-gallery-shift", "0px");
      stage.style.setProperty("--project-opacity", "1");
      stage.dataset.projectMotion = "settled";
    };

    if (reducedMotion) {
      setRestingState();
      return undefined;
    }

    let animationFrame = null;
    let ticking = false;

    const update = () => {
      const rect = stage.getBoundingClientRect();
      const motion = resolveProjectPerspective({
        top: rect.top,
        height: rect.height,
        viewportHeight: window.innerHeight,
        viewportWidth: window.innerWidth
      });

      stage.style.setProperty("--project-progress", motion.progress.toFixed(3));
      stage.style.setProperty("--project-tilt", motion.tilt);
      stage.style.setProperty("--project-scale", motion.scale);
      stage.style.setProperty("--project-shift", motion.shift);
      stage.style.setProperty("--project-gallery-shift", motion.galleryShift);
      stage.style.setProperty("--project-opacity", motion.opacity);
      stage.dataset.projectMotion =
        motion.progress >= 0.985 ? "settled" : "approaching";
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
  }, [reducedMotion, stageRef]);
};
function PreviewImage({image, label, className, eager = false}) {
  const ref = React.useRef(null);
  return (
    <>
      <button
        className={"still " + className}
        type="button"
        onClick={() => ref.current.showModal()}
        aria-label={label + " — " + image.alt}
      >
        <img
          src={image.src}
          alt={image.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
        <Icon name="zoom" size={18} />
      </button>
      <dialog
        ref={ref}
        aria-label={image.alt}
        className="lightbox"
        onClick={e => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <button
          aria-label={label === "Enlarge image" ? "Close" : "Kapat"}
          onClick={() => ref.current.close()}
        >
          <Icon name="close" size={24} />
        </button>
        <img src={image.src} alt={image.alt} loading="lazy" />
      </dialog>
    </>
  );
}
const ProjectMedia = ({project, copy, reducedMotion}) => {
  const stageRef = React.useRef(null);
  const videoRef = React.useRef(null);
  const manual = reducedMotion || Boolean(navigator.connection?.saveData);
  const [paused, setPaused] = React.useState(manual);
  const userPausedRef = React.useRef(manual);
  useProjectPerspective(stageRef, reducedMotion);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return undefined;
    }

    if (manual) {
      userPausedRef.current = true;
      video.pause();
      setPaused(true);
      return undefined;
    }

    userPausedRef.current = false;
    video.play()?.catch?.(() => setPaused(true));
    setPaused(false);

    if (!window.IntersectionObserver) {
      return undefined;
    }

    const observer = new window.IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          video.pause();
        } else if (!userPausedRef.current) {
          video.play()?.catch?.(() => setPaused(true));
        }
      });
    });
    observer.observe(video);

    return () => observer.disconnect();
  }, [project.video, manual]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (video.paused) {
      userPausedRef.current = false;
      video.play()?.catch?.(() => setPaused(true));
      setPaused(false);
    } else {
      userPausedRef.current = true;
      video.pause();
      setPaused(true);
    }
  };

  return (
    <div className="project-stage" ref={stageRef}>
      <div className="project-stage__plane">
        {project.video ? (
          <>
            <video
              ref={videoRef}
              src={project.video}
              poster={project.image}
              preload={manual ? "none" : "metadata"}
              muted
              loop
              playsInline
              autoPlay={!manual}
              aria-label={project.imageAlt}
            />
            <button
              className="project-stage__playback"
              type="button"
              aria-label={
                paused ? copy.projects.playMotion : copy.projects.pauseMotion
              }
              aria-pressed={paused}
              onClick={togglePlayback}
            >
              {paused ? copy.projects.playLabel : copy.projects.pauseLabel}
            </button>
          </>
        ) : (
          <PreviewImage
            image={{src: project.image, alt: project.imageAlt}}
            label={copy.projects.openPreview}
            className="full"
            eager={project.number === "01"}
          />
        )}
      </div>
      {project.gallery && (
        <div
          className="project-stage__filmstrip"
          aria-label={copy.projects.mediaLabel}
        >
          {project.gallery.map(image => (
            <PreviewImage
              key={image.src}
              image={image}
              label={copy.projects.openPreview}
              className="frame-still"
            />
          ))}
        </div>
      )}
    </div>
  );
};
export default ProjectMedia;
