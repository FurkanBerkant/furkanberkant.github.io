import React from "react";
import {Contour} from "./Coast";
import AboutPage from "./AboutPage";
import ContactPage from "./ContactPage";
import ExperiencePage from "./ExperiencePage";
import ProjectsPage from "./ProjectsPage";
import {Link, Route, Switch, useHistory, useLocation} from "react-router-dom";
import {
  capabilities,
  education,
  experiences,
  profile,
  technologyEvidence,
  visualProjects
} from "./portfolioData";
import {
  capabilitiesTr,
  educationTr,
  experiencesTr,
  profileTr,
  technologyEvidenceTr,
  visualProjectsTr
} from "./portfolioData.tr";
import {
  getInitialLanguage,
  LANGUAGE_STORAGE_KEY,
  uiCopy
} from "./portfolioI18n";
import {trackEvent} from "./analytics";
import TechnologiesPage from "./TechnologiesPage";
import {Topbar, HomePage, themes} from "./PortfolioUI";
import "./Portfolio2026.scss";

export const THEME_STORAGE_KEY = "berkant-portfolio-theme";
export const resolveInitialTheme = savedTheme =>
  themes.some(([id]) => id === savedTheme) ? savedTheme : "dark";

const getInitialTheme = () => {
  if (typeof window === "undefined") {
    return "dark";
  }

  try {
    return resolveInitialTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return "dark";
  }
};

const useReducedMotion = () => {
  const getPreference = () =>
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
  const [reducedMotion, setReducedMotion] = React.useState(getPreference);

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!query) {
      return undefined;
    }

    const update = event => setReducedMotion(event.matches);
    if (query.addEventListener) {
      query.addEventListener("change", update);
    } else {
      query.addListener?.(update);
    }

    return () => {
      if (query.removeEventListener) {
        query.removeEventListener("change", update);
      } else {
        query.removeListener?.(update);
      }
    };
  }, []);

  return reducedMotion;
};
const NotFoundPage = ({copy}) => (
  <section className="not-found route-page" aria-labelledby="not-found-heading">
    <span>{copy.notFound.code}</span>
    <h1 id="not-found-heading" tabIndex="-1">
      {copy.notFound.title}
    </h1>
    <p>{copy.notFound.copy}</p>
    <Link to="/">{copy.notFound.action} ↗</Link>
  </section>
);

const PageFooter = ({copy, profileData}) => (
  <footer className="page-footer">
    <span>
      © {new Date().getFullYear()} {profileData.name}
    </span>
    <span>{copy.footer.note}</span>
    <button
      onClick={() => {
        window.scrollTo(0, 0);
        document
          .querySelector("#main-content h1")
          ?.focus({preventScroll: true});
      }}
    >
      {copy.footer.backToTop}
    </button>
  </footer>
);

function Portfolio2026() {
  const location = useLocation();
  const history = useHistory();
  const pathname =
    location.pathname.length > 1
      ? location.pathname.replace(/\/+$/, "")
      : location.pathname;
  const [language, setLanguage] = React.useState(getInitialLanguage);
  const [theme, setTheme] = React.useState(getInitialTheme);
  const themeTransitionTimerRef = React.useRef(null);
  const previousPathRef = React.useRef(pathname);
  const tourPosition = React.useRef(0);
  const [tourTool, setTourTool] = React.useState("java");
  const trackedPathRef = React.useRef(pathname);
  const reducedMotion = useReducedMotion();
  const copy = uiCopy[language];
  const isTurkish = language === "tr";
  const isHome = pathname === "/";
  const profileData = isTurkish ? {...profile, ...profileTr} : profile;
  const experiencesData = isTurkish ? experiencesTr : experiences;
  const visualProjectsData = isTurkish ? visualProjectsTr : visualProjects;
  const capabilitiesData = isTurkish ? capabilitiesTr : capabilities;
  const technologyEvidenceData = isTurkish
    ? technologyEvidenceTr
    : technologyEvidence;
  const educationData = isTurkish ? educationTr : education;
  const routeMeta = copy.meta.routes[pathname] || copy.meta.notFound;
  const knownRoute = Boolean(copy.meta.routes[pathname]);

  React.useEffect(() => {
    if (location.pathname !== pathname) {
      history.replace(`${pathname}${location.search}${location.hash}`);
    }
  }, [history, location.hash, location.pathname, location.search, pathname]);

  React.useEffect(() => {
    document.documentElement.lang = language;
    document.title = routeMeta.title;
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute("content", language === "tr" ? "tr_TR" : "en_US");

    const canonicalUrl = `https://furkanberkant.github.io${
      pathname === "/" ? "/" : pathname
    }`;
    const description = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const robots = document.querySelector('meta[name="robots"]');
    const metadata = [
      ['meta[property="og:title"]', routeMeta.title],
      ['meta[property="og:description"]', routeMeta.description],
      ['meta[property="og:url"]', canonicalUrl],
      ['meta[name="twitter:title"]', routeMeta.title],
      ['meta[name="twitter:description"]', routeMeta.description],
      ['meta[name="twitter:url"]', canonicalUrl]
    ];

    description?.setAttribute("content", routeMeta.description);
    canonical?.setAttribute("href", canonicalUrl);
    robots?.setAttribute(
      "content",
      knownRoute
        ? "index, follow, max-image-preview:large, max-snippet:-1"
        : "noindex, nofollow"
    );
    metadata.forEach(([selector, value]) =>
      document.querySelector(selector)?.setAttribute("content", value)
    );

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Storage may be unavailable in privacy-focused browser contexts.
    }
  }, [knownRoute, language, pathname, routeMeta.description, routeMeta.title]);

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#f6f4ee" : "#051715");
    document
      .querySelector('meta[name="color-scheme"]')
      ?.setAttribute("content", theme === "light" ? "light" : "dark");

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Storage may be unavailable in privacy-focused browser contexts.
    }
  }, [theme]);

  React.useEffect(
    () => () => {
      if (themeTransitionTimerRef.current) {
        window.clearTimeout(themeTransitionTimerRef.current);
        themeTransitionTimerRef.current = null;
      }
      delete document.documentElement.dataset.themeTransition;
    },
    []
  );

  React.useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
    if (reducedMotion || !window.IntersectionObserver) {
      revealItems.forEach(item => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new window.IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve?.(entry.target);
          }
        });
      },
      {threshold: 0.08, rootMargin: "0px 0px -48px 0px"}
    );
    revealItems.forEach(item => observer.observe(item));

    return () => observer.disconnect();
  }, [language, pathname, reducedMotion, location.hash]);

  React.useLayoutEffect(() => {
    if (previousPathRef.current !== pathname) {
      previousPathRef.current = pathname;
      if (pathname !== "/") window.scrollTo?.(0, 0);
      document.querySelector("#main-content h1[tabindex='-1']")?.focus({
        preventScroll: true
      });
    }
  }, [pathname]);

  React.useEffect(() => {
    const section = location.hash.slice(1);
    if (!section) return;
    const target = document.getElementById(section);
    if (target?.matches("main article")) {
      window.scrollTo?.(0, 0);
      target.setAttribute("tabindex", "-1");
      target.focus({preventScroll: true});
    }
  }, [location.hash, location.key, pathname]);

  React.useEffect(() => {
    if (trackedPathRef.current !== pathname) {
      trackedPathRef.current = pathname;
      trackEvent("page_view", {
        page_path: pathname,
        page_title: routeMeta.title
      });
    }
  }, [pathname, routeMeta.title]);

  const changeLanguage = nextLanguage => {
    if (nextLanguage === language) {
      return;
    }

    trackEvent("language_change", {
      previous_language: language,
      selected_language: nextLanguage
    });
    setLanguage(nextLanguage);
  };

  const changeTheme = nextTheme => {
    if (nextTheme === theme) {
      return;
    }

    if (themeTransitionTimerRef.current) {
      window.clearTimeout(themeTransitionTimerRef.current);
    }
    document.documentElement.dataset.themeTransition = "true";
    themeTransitionTimerRef.current = window.setTimeout(() => {
      delete document.documentElement.dataset.themeTransition;
      themeTransitionTimerRef.current = null;
    }, 240);

    trackEvent("theme_change", {
      previous_theme: theme,
      selected_theme: nextTheme
    });
    setTheme(nextTheme);
  };

  return (
    <div
      data-finish="petrol"
      className={`portfolio-site ${
        isHome ? "portfolio-site--home" : "portfolio-site--route"
      }`}
      data-language={language}
      data-theme={theme}
      data-route={pathname}
    >
      <a
        className="skip-link"
        href="#main-content"
        onClick={e => {
          e.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        {copy.skipLink}
      </a>
      <Topbar
        copy={copy}
        pathname={pathname}
        theme={theme}
        language={language}
        onThemeChange={changeTheme}
        onLanguageChange={changeLanguage}
        profile={profileData}
      />

      <main
        id="main-content"
        tabIndex="-1"
        key={pathname}
        className={isHome ? "site-main--home" : "site-main--route"}
      >
        {!isHome && <Contour />}
        <Switch>
          <Route exact path="/">
            <HomePage
              selected={tourTool}
              setSelected={setTourTool}
              positionRef={tourPosition}
              initialPage={history.action === "POP" ? tourPosition.current : 0}
              copy={copy}
              profileData={profileData}
              language={language}
              reducedMotion={reducedMotion}
            />
          </Route>
          <Route exact path="/technologies">
            <TechnologiesPage
              tr={isTurkish}
              copy={copy}
              capabilitiesData={capabilitiesData}
              reducedMotion={reducedMotion}
              technologyEvidenceData={technologyEvidenceData}
            />
          </Route>
          <Route exact path="/projects">
            <ProjectsPage
              language={language}
              copy={copy}
              visualProjectsData={visualProjectsData}
              profileData={profileData}
              reducedMotion={reducedMotion}
            />
          </Route>
          <Route exact path="/experience">
            <ExperiencePage
              copy={copy}
              experiencesData={experiencesData}
              reducedMotion={reducedMotion}
            />
          </Route>
          <Route exact path="/about">
            <AboutPage
              copy={copy}
              profileData={profileData}
              educationData={educationData}
              reducedMotion={reducedMotion}
            />
          </Route>
          <Route exact path="/contact">
            <ContactPage
              copy={copy}
              profileData={profileData}
              language={language}
            />
          </Route>
          <Route>
            <NotFoundPage copy={copy} />
          </Route>
        </Switch>
      </main>

      {!isHome && <PageFooter copy={copy} profileData={profileData} />}
    </div>
  );
}

export default Portfolio2026;
