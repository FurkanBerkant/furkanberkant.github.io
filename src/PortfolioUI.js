import {Seal} from "./Opening";
import DiscTour from "./DiscTour";
import React from "react";
import {Link, NavLink} from "react-router-dom";
import {trackEvent} from "./analytics";

const parts = [
  "/images/stack/petrol-0.webp",
  "/images/stack/petrol-1.webp",
  "/images/stack/petrol-2.webp"
];

const paths = {
  next: "M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5",
  arrow: "M5 19 19 5M6 5h13v13",
  down: "M12 3v13m-6-6 6 6 6-6M4 16v5h16v-5",
  plus: "M5 12h14M12 5v14",
  close: "m5 5 14 14M5 19 19 5",
  menu: "M3 8h18M3 16h18",
  mail: "M2 5h20v14H2z M2 6l10 7L22 6",
  moon: "M21 13A9.2 9.2 0 0 1 11 3 9 9 0 1 0 21 13Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M2 12h2m16 0h2M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  copy: "M9 9h12v12H9zM15 5V3H3v12h2",
  check: "m4 12 5 5L20 6",
  zoom: "M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6",
  linkedin:
    "M20.5 2h-17C2.7 2 2 2.7 2 3.5v17c0 .8.7 1.5 1.5 1.5h17c.8 0 1.5-.7 1.5-1.5v-17c0-.8-.7-1.5-1.5-1.5ZM8 19H5V9.5h3ZM6.5 8.1a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6ZM19 19h-3v-4.7c0-1.2 0-2.5-1.6-2.5s-1.8 1.2-1.8 2.4V19H9.7V9.5h2.8v1.3h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.5 2 3.5 4.6Z",
  github:
    "M12 .8a11.5 11.5 0 0 0-3.64 22.4c.57.1.78-.25.78-.55l-.02-2.14c-3.2.69-3.87-1.36-3.87-1.36-.53-1.34-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.02 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.56-.3-5.24-1.28-5.24-5.67 0-1.26.45-2.29 1.19-3.1-.12-.3-.52-1.46.12-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.64 1.59.24 2.75.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.4-2.69 5.37-5.25 5.66.42.36.78 1.05.78 2.13l-.01 3.15c0 .3.2.66.79.55A11.5 11.5 0 0 0 12 .8Z"
};
export function Icon({name, size = 18}) {
  const fill = name === "linkedin" || name === "github";
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={fill ? "currentColor" : "none"}
      stroke={fill ? "none" : "currentColor"}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} fillRule="evenodd" />
    </svg>
  );
}

const routes = [
  "home",
  "experience",
  "projects",
  "technologies",
  "about",
  "contact"
];
export const themes = [
  ["dark", "moon", "warmDark"],
  ["light", "sun", "paperLight"]
];

export function Topbar({
  copy,
  theme,
  language,
  onThemeChange,
  onLanguageChange,
  pathname,
  profile
}) {
  const [menu, setMenu] = React.useState(null);
  const header = React.useRef(null),
    burger = React.useRef(null),
    picker = React.useRef(null);
  React.useEffect(() => setMenu(null), [pathname]);
  React.useEffect(() => {
    if (!menu) return;
    function dismiss(e) {
      if (e.key === "Escape") {
        (menu === "nav" ? burger : picker).current?.focus();
        setMenu(null);
      }
      if (!header.current?.contains(e.target)) setMenu(null);
    }
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [menu]);
  const navOpen = menu === "nav",
    themeOpen = menu === "theme";
  return (
    <header ref={header} className="site-topbar">
      <div className="frame head-row">
        <Link
          to="/"
          className="site-index"
          aria-label={copy.aria.home}
          onClick={() => {
            setMenu(null);
            window.scrollTo(0, 0);
          }}
        >
          <Seal />
          {pathname !== "/" && (
            <span>
              Berkant <span>Kubat</span>
            </span>
          )}
        </Link>
        {pathname === "/" && (
          <Link className="profile-shortcut" to="/about">
            {copy.navigation.about}
            <Icon name="arrow" size={13} />
          </Link>
        )}
        <button
          className="hamburger icon-button"
          ref={burger}
          aria-expanded={navOpen}
          aria-controls="main-nav"
          aria-label={navOpen ? copy.close : copy.menu}
          onClick={() => setMenu(navOpen ? null : "nav")}
        >
          <Icon name={navOpen ? "close" : "menu"} size={23} />
        </button>
        <nav
          id="main-nav"
          className={"site-primary-nav" + (navOpen ? " is-open" : "")}
          aria-label={copy.primaryNavigationLabel}
        >
          {routes.map(id => (
            <NavLink
              exact
              key={id}
              to={id === "home" ? "/" : "/" + id}
              activeClassName="is-active"
              onClick={() => {
                setMenu(null);
                window.scrollTo(0, 0);
              }}
            >
              <span className="site-primary-nav__label">
                {copy.navigation[id]}
              </span>
            </NavLink>
          ))}
        </nav>
        <div className="site-controls">
          <div
            className="language-switch"
            role="group"
            aria-label={copy.language.label}
          >
            {["en", "tr"].map(lang => (
              <button
                key={lang}
                lang={lang}
                aria-label={lang === "tr" ? "TR · Türkçe" : "EN · English"}
                aria-pressed={language === lang}
                onClick={() => {
                  onLanguageChange(lang);
                  setMenu(null);
                }}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="theme-chooser">
            <button
              className="icon-button"
              aria-label={copy.theme.label}
              aria-expanded={themeOpen}
              aria-controls="palette"
              onClick={() => setMenu(themeOpen ? null : "theme")}
              ref={picker}
            >
              <Icon name={themes.find(t => t[0] === theme)[1]} size={19} />
            </button>
            <div
              hidden={!themeOpen}
              id="palette"
              className="theme-switch"
              role="group"
              aria-label={copy.theme.label}
            >
              {themes.map(([id, icon, k]) => (
                <button
                  key={id}
                  aria-label={copy.theme[k + "Aria"]}
                  aria-pressed={id === theme}
                  onClick={() => {
                    onThemeChange(id);
                    setMenu(null);
                    picker.current?.focus();
                  }}
                >
                  <Icon name={icon} size={16} />
                  {copy.theme[k]}
                  {theme === id && <Icon name="check" size={16} />}
                </button>
              ))}
            </div>
          </div>
          <a
            className="resume-link"
            href={profile.resume}
            download="Berkant_Kubat.pdf"
            aria-label={copy.home.download}
            onClick={() =>
              trackEvent("resume_download", {placement: "header", language})
            }
          >
            {copy.resume}
            <Icon name="down" size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}

export function CopyMail({email, copy}) {
  const [outcome, set] = React.useState("");
  const timer = React.useRef();
  React.useEffect(() => () => clearTimeout(timer.current), []);
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      set("copied");
    } catch {
      set("select");
      window.prompt(copy.home.select, email);
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => set(""), 2200);
  }
  return (
    <span className="copy-address">
      <button
        className="icon-button"
        onClick={copyAddress}
        title={copy.home.copy}
        aria-label={copy.home.copy}
      >
        <Icon name={outcome === "copied" ? "check" : "copy"} />
      </button>
      <span className="copy-response" role="status">
        {outcome && copy.home[outcome]}
      </span>
    </span>
  );
}

export function HomePage(props) {
  return <DiscTour {...props} parts={parts} Icon={Icon} />;
}
