import React from "react";
import {resolveProjectPerspective} from "./ProjectMedia";
import {resolveTimelineProgress} from "./ExperiencePage";
import {makeProjector, approach} from "./discProjection";
import ReactDOM from "react-dom";
import {act} from "react-dom/test-utils";
import App from "./App";
import {shouldEnableAnalytics, trackEvent} from "./analytics";
import {THEME_STORAGE_KEY, resolveInitialTheme} from "./Portfolio2026";
import {
  LANGUAGE_STORAGE_KEY,
  resolveInitialLanguage,
  uiCopy
} from "./portfolioI18n";

let reduceMotion = false;
let intersectionObservers = [];

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: query === "(prefers-reduced-motion: reduce)" && reduceMotion,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn()
  }))
});

Object.defineProperty(window.HTMLMediaElement.prototype, "muted", {
  writable: true,
  value: false
});

window.IntersectionObserver = jest.fn();
window.HTMLMediaElement.prototype.play = jest.fn();
window.HTMLMediaElement.prototype.pause = jest.fn();
window.scrollTo = jest.fn();
window.requestAnimationFrame = jest.fn(callback => callback());
window.cancelAnimationFrame = jest.fn();

const ensureHeadElement = (selector, attributes) => {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement(attributes.tag || "meta");
    Object.entries(attributes).forEach(([name, value]) => {
      if (name !== "tag") {
        element.setAttribute(name, value);
      }
    });
    document.head.appendChild(element);
  }

  return element;
};

const renderAt = (path = "/") => {
  window.history.replaceState({}, "", path);
  const div = document.createElement("div");
  document.body.appendChild(div);

  act(() => {
    ReactDOM.render(<App />, div);
  });

  return {
    div,
    cleanup() {
      act(() => {
        ReactDOM.unmountComponentAtNode(div);
      });
      div.remove();
    }
  };
};

const click = element => {
  act(() => {
    element.dispatchEvent(
      new MouseEvent("click", {bubbles: true, cancelable: true, button: 0})
    );
  });
};

const keyDown = (element, key) => {
  act(() => {
    element.dispatchEvent(
      new KeyboardEvent("keydown", {bubbles: true, cancelable: true, key})
    );
  });
};

beforeEach(() => {
  delete window.gtag;
  delete window.dataLayer;
  reduceMotion = false;
  document.body.innerHTML = "";
  window.history.replaceState({}, "", "/");
  window.localStorage.clear();
  window.sessionStorage.clear();
  window.localStorage.setItem(LANGUAGE_STORAGE_KEY, "en");
  window.localStorage.setItem(THEME_STORAGE_KEY, "dark");
  document.documentElement.lang = "en";
  document.documentElement.dataset.theme = "dark";
  window.matchMedia.mockImplementation(query => ({
    matches: query === "(prefers-reduced-motion: reduce)" && reduceMotion,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn()
  }));
  window.scrollTo.mockClear();
  window.requestAnimationFrame.mockClear();
  window.cancelAnimationFrame.mockClear();

  ensureHeadElement('meta[name="description"]', {
    name: "description",
    content: ""
  });
  ensureHeadElement('meta[name="robots"]', {
    name: "robots",
    content: "index, follow"
  });
  ensureHeadElement('link[rel="canonical"]', {
    tag: "link",
    rel: "canonical",
    href: ""
  });

  intersectionObservers = [];
  window.IntersectionObserver.mockClear();
  window.IntersectionObserver.mockImplementation((callback, options) => {
    const observedTargets = [];
    const observer = {
      callback,
      options,
      observedTargets,
      observe: jest.fn(target => observedTargets.push(target)),
      unobserve: jest.fn(),
      disconnect: jest.fn()
    };

    intersectionObservers.push(observer);
    return observer;
  });
  window.HTMLMediaElement.prototype.play.mockClear();
  window.HTMLMediaElement.prototype.play.mockImplementation(() =>
    Promise.resolve()
  );
  window.HTMLMediaElement.prototype.pause.mockClear();
});

it("identifies Berkant, introduces his backend work and links the resume, projects and social profiles", () => {
  const {div, cleanup} = renderAt();
  expect(div.querySelector("h1").textContent).toBe("Berkant Kubat");
  expect(div.querySelector(".intro-role").textContent).toBe(
    "Java Backend Developer"
  );
  expect(div.querySelector(".resume-link[download]").getAttribute("href")).toBe(
    "/Berkant_KUBAT.pdf"
  );
  expect(div.querySelectorAll(".slab")).toHaveLength(3);
  expect(div.querySelectorAll("main section")).toHaveLength(1);
  expect(div.querySelector(".feature-block")).toBeNull();
  expect(div.querySelector(".studio-bar")).toBeNull();
  expect(div.querySelector("#profile-github-home")).not.toBeNull();
  expect(div.querySelector("#profile-linkedin-home")).not.toBeNull();
  expect(
    div.querySelector(".index-links a[href='/projects']").getAttribute("href")
  ).toBe("/projects");
  cleanup();
});
it("opens each chapter from the stack and supports keyboard return", () => {
  const {div, cleanup} = renderAt("/");
  for (const [i, route] of [
    "experience",
    "projects",
    "technologies"
  ].entries()) {
    expect(div.querySelectorAll(".stack-entry")[i].getAttribute("href")).toBe(
      "/" + route
    );
    click(div.querySelectorAll(".tour-stops button")[i + 1]);
    expect(
      div.querySelector(".tour-link").getAttribute("href").split("#")[0]
    ).toBe("/" + route);
    expect(div.querySelector(".tour-window").dataset.step).toBe(String(i + 1));
    keyDown(document.activeElement, "Escape");
    expect(div.querySelector(".index-links")).not.toBeNull();
  }
  cleanup();
});
it("supports moving forward and back through the disc tour", () => {
  const {div, cleanup} = renderAt("/");
  for (const i of [1, 2, 3, 0]) {
    click(div.querySelector(".tour-next"));
    expect(div.querySelector(".tour-window").dataset.step).toBe(String(i));
  }
  keyDown(div, "End");
  click(div.querySelector(".tour-prev"));
  expect(div.querySelector(".tour-info h2").textContent).toBe("ReelShelf");
  click(div.querySelector(".tour-link"));
  expect(window.location.pathname).toBe("/projects");
  cleanup();
});
it("preserves project destinations and closes the mobile menu when a link is selected", () => {
  const {div, cleanup} = renderAt();
  click(div.querySelector(".hamburger"));
  expect(div.querySelector(".hamburger").getAttribute("aria-expanded")).toBe(
    "true"
  );
  click(div.querySelector(".site-primary-nav a[href='/projects']"));
  expect(div.querySelector(".hamburger").getAttribute("aria-expanded")).toBe(
    "false"
  );
  expect(div.querySelector(".project-chapter").id).toBe("reelshelf");
  expect(
    div.querySelector(".project-chapter__links a").getAttribute("href")
  ).toContain("FurkanBerkant/reelShelf");
  cleanup();
});
it("opens an experience entry from the front page and preserves its fragment", () => {
  const {div, cleanup} = renderAt();
  click(div.querySelector(".site-primary-nav a[href='/experience']"));
  click(div.querySelector("a[href='/experience#comodif']"));
  expect(window.location.hash).toBe("#comodif");
  expect(document.activeElement).toBe(div.querySelector("#comodif"));
  cleanup();
});

it("renders every route independently with the preserved real content", () => {
  let rendered = renderAt("/technologies");
  expect(rendered.div.querySelector(".technologies-page h1").textContent).toBe(
    "Technologies"
  );
  expect(uiCopy.en.technologies.title).toBe("Technologies");
  expect(uiCopy.tr.technologies.title).toBe("Teknolojiler");
  expect(rendered.div.querySelectorAll(".tool-groups section")).toHaveLength(4);
  expect(rendered.div.querySelectorAll("[data-tool]")).toHaveLength(16);
  expect(rendered.div.querySelector(".tool-readout h2").textContent).toBe(
    "Java"
  );
  expect(rendered.div.querySelector(".project-chapter")).toBeNull();
  rendered.cleanup();

  rendered = renderAt("/projects");
  expect(rendered.div.querySelector(".projects-page h1").textContent).toBe(
    "Selected Projects"
  );
  expect(uiCopy.en.projects.title).toBe("Selected Projects");
  expect(uiCopy.tr.projects.title).toBe("Seçili projeler");
  expect(
    JSON.stringify({en: uiCopy.en.projects, tr: uiCopy.tr.projects})
  ).not.toMatch(/staged|sahne/i);
  expect(rendered.div.querySelectorAll(".project-chapter")).toHaveLength(1);
  expect(rendered.div.querySelectorAll(".project-stage")).toHaveLength(1);
  expect(rendered.div.querySelector(".project-chapter").dataset.layout).toBe(
    "feature"
  );
  expect(rendered.div.textContent).toContain("NewDrive");
  expect(rendered.div.textContent).toContain("Fund Search");
  expect(rendered.div.textContent).toContain("Randevio");
  expect(
    rendered.div.querySelector(
      "video[src='/images/projects/reelshelf-motion.mp4']"
    )
  ).not.toBeNull();
  click(rendered.div.querySelector("a[href='/projects#newdrive']"));
  expect(rendered.div.querySelector(".project-chapter").dataset.layout).toBe(
    "split"
  );
  expect(rendered.div.querySelector(".project-chapter").id).toBe("newdrive");
  expect(rendered.div.querySelector("video")).toBeNull();
  click(rendered.div.querySelector("a[href='/projects#tugrul']"));
  expect(rendered.div.querySelector(".project-chapter").dataset.layout).toBe(
    "panorama"
  );
  expect(
    rendered.div.querySelector("a[href='https://tugrulhukuk.av.tr/']")
  ).not.toBeNull();
  expect(rendered.div.querySelector(".architecture-plate")).toBeNull();
  rendered.cleanup();

  rendered = renderAt("/experience");
  expect(rendered.div.querySelectorAll(".chronicle-entry")).toHaveLength(1);
  expect(rendered.div.querySelector(".work-chronicle__beam")).not.toBeNull();
  expect(rendered.div.textContent).toContain("existing telemetry pipeline");
  expect(rendered.div.textContent).toContain("Remote · İstanbul office");

  expect(
    rendered.div.querySelector("img[src='/images/work/acep-hero.webp']")
  ).not.toBeNull();
  click(rendered.div.querySelector("a[href='/experience#otoparcasan']"));
  expect(rendered.div.textContent).toContain("Jan 2021 — May 2021");
  expect(rendered.div.textContent).not.toContain("Kafka");
  rendered.cleanup();

  rendered = renderAt("/about");
  expect(rendered.div.querySelector(".about-collage")).not.toBeNull();
  expect(rendered.div.querySelector(".signature-mark svg")).toBeNull();
  expect(rendered.div.querySelector(".signature-mark span").textContent).toBe(
    "Berkant"
  );
  expect(
    rendered.div.querySelector(".signature-mark").getAttribute("aria-label")
  ).toBe("Handwritten Berkant signature");
  expect(
    Array.from(rendered.div.querySelectorAll(".about-fabric dt")).map(
      item => item.textContent
    )
  ).toEqual(["Location", "Education"]);
  expect(rendered.div.querySelector(".about-fabric .coast")).not.toBeNull();
  expect(rendered.div.querySelector(".about-fabric").textContent).not.toContain(
    "BK"
  );
  expect(rendered.div.querySelector(".about-now").textContent).toContain(
    "Interface design"
  );
  expect(rendered.div.querySelectorAll(".course-links a")).toHaveLength(3);
  expect(rendered.div.textContent).toContain("Statistics and Computer Science");
  rendered.cleanup();

  rendered = renderAt("/contact");
  expect(rendered.div.querySelectorAll(".directory-row")).toHaveLength(5);
  expect(
    rendered.div.querySelector("a[href='mailto:berkantkubat.dev@gmail.com']")
  ).not.toBeNull();
  expect(
    rendered.div.querySelector("a[href='/Berkant_KUBAT.pdf']")
  ).not.toBeNull();
  expect(rendered.div.textContent).not.toMatch(/available for work/i);
  rendered.cleanup();
});

it("uses CV titles without inferring a contract at Otoparcasan", () => {
  for (const language of ["en", "tr"]) {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    const {div, cleanup} = renderAt("/experience");
    expect(div.textContent).not.toMatch(/50%|%50|Architected|p95/i);
    expect(div.textContent).toContain(
      language === "tr"
        ? "60 binden fazla cihaz kayıtlıydı"
        : "60,000 devices were registered"
    );
    expect(div.querySelector(".mobiqu-note").textContent).toContain(
      language === "tr" ? "tek başıma" : "on my own"
    );
    expect(div.querySelector(".mobiqu-note").textContent).toContain(
      language === "tr" ? "sipariş" : "order"
    );
    expect(
      div.querySelectorAll(".chronicle-entry__record > p").length
    ).toBeLessThanOrEqual(3);
    expect(div.querySelector(".work-case").textContent).toContain("PostgreSQL");
    expect(div.querySelector(".work-case").textContent).not.toContain("%");
    expect(div.textContent).toContain("Kafka");
    click(div.querySelector("a[href='/experience#otoparcasan']"));
    expect(div.textContent).toContain("Python Developer");
    expect(div.textContent).not.toMatch(/Staj|Internship/i);
    cleanup();
  }
});

it("keeps container-scroll motion readable for project screenshots", () => {
  const approaching = resolveProjectPerspective({
    top: 800,
    height: 640,
    viewportHeight: 800,
    viewportWidth: 1280
  });
  const halfway = resolveProjectPerspective({
    top: 80,
    height: 640,
    viewportHeight: 800,
    viewportWidth: 1280
  });
  const settled = resolveProjectPerspective({
    top: -640,
    height: 640,
    viewportHeight: 800,
    viewportWidth: 1280
  });
  const compact = resolveProjectPerspective({
    top: 800,
    height: 420,
    viewportHeight: 800,
    viewportWidth: 390
  });

  expect(approaching.progress).toBe(0);
  expect(approaching.tilt).toBe("10.00deg");
  expect(approaching.scale).toBe("0.9400");
  expect(approaching.shift).toBe("30.00px");
  expect(halfway.progress).toBeCloseTo(0.5, 4);
  expect(halfway.tilt).toBe("5.00deg");
  expect(halfway.scale).toBe("0.9700");
  expect(halfway.shift).toBe("15.00px");
  expect(settled.progress).toBe(1);
  expect(settled.tilt).toBe("0.00deg");
  expect(settled.scale).toBe("1.0000");
  expect(settled.shift).toBe("0.00px");
  expect(compact.tilt).toBe("6.00deg");
  expect(compact.scale).toBe("0.9600");
  expect(compact.shift).toBe("18.00px");
});

it("matches Aceternity timeline start and end scroll offsets", () => {
  const before = resolveTimelineProgress({
    top: 800,
    height: 1600,
    viewportHeight: 800
  });
  const halfway = resolveTimelineProgress({
    top: -560,
    height: 1600,
    viewportHeight: 800
  });
  const complete = resolveTimelineProgress({
    top: -1200,
    height: 1600,
    viewportHeight: 800
  });

  expect(before.progress).toBe(0);
  expect(before.opacity).toBe(0);
  expect(halfway.progress).toBeCloseTo(0.5, 4);
  expect(halfway.opacity).toBe(1);
  expect(complete.progress).toBe(1);
  expect(complete.opacity).toBe(1);
});

it("marks exactly one clean route as current in the route rail", () => {
  const paths = [
    "/",
    "/technologies",
    "/projects",
    "/experience",
    "/about",
    "/contact"
  ];

  paths.forEach(path => {
    const {div, cleanup} = renderAt(path);
    const current = div.querySelector(`.site-primary-nav a[href='${path}']`);

    expect(current.classList.contains("is-active")).toBe(true);
    expect(current.getAttribute("aria-current")).toBe("page");
    expect(
      div.querySelectorAll(".site-primary-nav a[aria-current='page']")
    ).toHaveLength(1);
    expect(current.querySelector(".site-primary-nav__label").textContent).toBe(
      path === "/"
        ? "Home"
        : path.slice(1).replace(/^./, character => character.toUpperCase())
    );
    expect(
      div.querySelector(".site-primary-nav").getAttribute("aria-label")
    ).toBe("Primary navigation");
    expect(div.querySelector(".route-dock")).toBeNull();
    cleanup();
  });
});

it("keeps the selected tool in the URL and makes every example accessible", () => {
  reduceMotion = true;
  const {div, cleanup} = renderAt("/technologies#redis");
  expect(div.querySelector(".tool-readout h2").textContent).toBe("Redis");
  for (const button of div.querySelectorAll("[data-tool]")) {
    click(button);
    expect(window.location.hash).toBe("#" + button.dataset.tool);
    expect(div.querySelector(".tool-readout h2").textContent).toBe(
      button.textContent
    );
    expect(
      div.querySelector(".tool-readout p").textContent.length
    ).toBeGreaterThan(20);
    expect(
      div.querySelector(".dial-select [aria-pressed=true]").dataset.id
    ).toBe(button.dataset.tool);
  }
  click(div.querySelector(".dial-select [data-id=docker]"));
  expect(window.location.hash).toBe("#docker");
  keyDown(div.querySelector(".dial-select [data-id=docker]"), "ArrowRight");
  expect(window.location.hash).toBe("#kubernetes");
  cleanup();
});
it("falls back to Java for an invalid tool id", () => {
  const {div, cleanup} = renderAt("/technologies#constructor");
  expect(div.querySelector(".tool-readout h2").textContent).toBe("Java");
  cleanup();
});
it("switches language and route metadata without leaving the route", () => {
  const {div, cleanup} = renderAt("/experience");
  const turkishButton = div.querySelector(
    ".site-controls .language-switch button[lang='tr']"
  );
  window.gtag = jest.fn();

  expect(document.title).toBe("Experience — Berkant Kubat");
  expect(document.querySelector('meta[name="description"]').content).toContain(
    "professional software engineering experience"
  );
  click(turkishButton);
  expect(window.location.pathname).toBe("/experience");
  expect(document.documentElement.lang).toBe("tr");
  expect(document.title).toBe("Deneyim — Berkant Kubat");
  expect(div.querySelector(".experience-page h1").textContent).toBe("Deneyim");
  expect(div.textContent).toContain("Uzaktan · İstanbul ofisi");
  expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("tr");
  expect(window.gtag).toHaveBeenCalledWith("event", "language_change", {
    previous_language: "en",
    selected_language: "tr"
  });

  cleanup();
});

it("preserves theme and language through client navigation and direct entry", () => {
  let rendered = renderAt("/projects");
  const themeButtons = rendered.div.querySelectorAll(
    ".site-controls .theme-switch button"
  );
  const turkishButton = rendered.div.querySelector(
    ".site-controls .language-switch button[lang='tr']"
  );

  click(themeButtons[1]);
  click(turkishButton);
  click(rendered.div.querySelector(".site-primary-nav a[href='/about']"));

  expect(window.location.pathname).toBe("/about");
  expect(rendered.div.querySelector(".portfolio-site").dataset.theme).toBe(
    "light"
  );
  expect(document.documentElement.lang).toBe("tr");
  expect(rendered.div.querySelector(".about-page h1").textContent).toBe(
    "Hakkımda"
  );
  rendered.cleanup();

  rendered = renderAt("/contact");
  expect(rendered.div.querySelector(".portfolio-site").dataset.theme).toBe(
    "light"
  );
  expect(document.documentElement.lang).toBe("tr");
  expect(rendered.div.textContent).toContain(
    "Bana e-posta ile ulaşabilirsiniz"
  );
  rendered.cleanup();
});

it("restores valid preferences and rejects unknown values", () => {
  window.localStorage.setItem(LANGUAGE_STORAGE_KEY, "tr");
  window.localStorage.setItem(THEME_STORAGE_KEY, "light");
  const {div, cleanup} = renderAt("/");

  expect(document.documentElement.lang).toBe("tr");
  expect(div.querySelector(".portfolio-site").dataset.theme).toBe("light");
  expect(div.querySelector("h1").textContent).toBe("Berkant Kubat");
  expect(resolveInitialLanguage(null, "tr-TR")).toBe("tr");
  expect(resolveInitialLanguage("en", "tr-TR")).toBe("en");
  expect(resolveInitialLanguage("tr", "en-US")).toBe("tr");
  expect(resolveInitialLanguage("de", "de-DE")).toBe("en");
  expect(resolveInitialTheme("dark")).toBe("dark");
  expect(resolveInitialTheme("light")).toBe("light");
  expect(resolveInitialTheme("cyber")).toBe("dark");
  expect(resolveInitialTheme("sepia")).toBe("dark");
  expect(resolveInitialTheme(null)).toBe("dark");

  cleanup();
});

it("selects a palette and dismisses the theme popover with motion disabled", () => {
  reduceMotion = true;
  const {div, cleanup} = renderAt("/");
  const trigger = div.querySelector(".theme-chooser > button");
  click(trigger);
  const buttons = div.querySelectorAll(".theme-switch button");
  expect(buttons[0].getAttribute("aria-pressed")).toBe("true");
  click(buttons[1]);
  expect(buttons[1].getAttribute("aria-pressed")).toBe("true");
  expect(document.documentElement.dataset.theme).toBe("light");
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(window.requestAnimationFrame).not.toHaveBeenCalled();
  cleanup();
});

it("localizes the About detail labels", () => {
  window.localStorage.setItem(LANGUAGE_STORAGE_KEY, "tr");
  const {div, cleanup} = renderAt("/about");

  expect(div.querySelector(".signature-mark").getAttribute("aria-label")).toBe(
    "El yazısıyla Berkant imzası"
  );
  expect(
    Array.from(div.querySelectorAll(".about-fabric dt")).map(
      item => item.textContent
    )
  ).toEqual(["Konum", "Eğitim"]);

  cleanup();
});

it("tracks contact and client-side route events without personal data", () => {
  const {div, cleanup} = renderAt("/contact");
  window.gtag = jest.fn();
  const emailLink = div.querySelector("#contact-email-card");
  emailLink.addEventListener("click", event => event.preventDefault());

  click(emailLink);
  click(div.querySelector(".site-primary-nav a[href='/projects']"));

  expect(window.gtag).toHaveBeenCalledWith("event", "contact_attempt", {
    method: "email",
    placement: "contact",
    language: "en"
  });
  expect(window.gtag).toHaveBeenCalledWith("event", "page_view", {
    page_path: "/projects",
    page_title: "Projects — Berkant Kubat"
  });
  expect(JSON.stringify(window.gtag.mock.calls)).not.toContain(
    "berkantkubat.dev@gmail.com"
  );

  cleanup();
});

it("enables analytics only for secure production hosts", () => {
  expect(
    shouldEnableAnalytics({
      nodeEnv: "production",
      hostname: "berkantkubat.is-a.dev",
      protocol: "https:"
    })
  ).toBe(true);
  expect(
    shouldEnableAnalytics({
      nodeEnv: "development",
      hostname: "furkanberkant.github.io",
      protocol: "https:"
    })
  ).toBe(false);
  expect(
    shouldEnableAnalytics({
      nodeEnv: "production",
      hostname: "127.0.0.1",
      protocol: "https:"
    })
  ).toBe(false);
  expect(
    shouldEnableAnalytics({
      nodeEnv: "production",
      hostname: "portfolio.local",
      protocol: "https:"
    })
  ).toBe(false);
  expect(
    shouldEnableAnalytics({
      nodeEnv: "production",
      hostname: "furkanberkant.github.io",
      protocol: "http:"
    })
  ).toBe(false);
  expect(trackEvent("language_change")).toBe(false);
});

it("plays ReelShelf only while appropriate and exposes a pause control", () => {
  const {div, cleanup} = renderAt("/projects");
  const video = div.querySelector(".project-stage video");
  const control = div.querySelector(".project-stage__playback");
  let paused = false;
  Object.defineProperty(video, "paused", {
    configurable: true,
    get: () => paused
  });
  video.play.mockImplementation(() => {
    paused = false;
    return Promise.resolve();
  });
  video.pause.mockImplementation(() => {
    paused = true;
  });
  const mediaObserver = intersectionObservers.find(observer =>
    observer.observedTargets.includes(video)
  );

  expect(mediaObserver).toBeDefined();
  expect(window.HTMLMediaElement.prototype.play).toHaveBeenCalled();
  click(control);
  expect(paused).toBe(true);
  expect(control.getAttribute("aria-pressed")).toBe("true");
  click(control);
  expect(paused).toBe(false);
  act(() => {
    mediaObserver.callback([{target: video, isIntersecting: false}]);
  });
  expect(paused).toBe(true);

  cleanup();
  expect(mediaObserver.disconnect).toHaveBeenCalled();
});

it("honors reduced motion for the intro, technology scene and project media", () => {
  reduceMotion = true;
  let rendered = renderAt("/");
  expect(rendered.div.querySelector(".assembly")).not.toBeNull();
  expect(window.requestAnimationFrame).not.toHaveBeenCalled();
  expect(rendered.div.querySelectorAll(".site-primary-nav a")).toHaveLength(6);
  rendered.cleanup();

  rendered = renderAt("/technologies");
  click(rendered.div.querySelector("[data-tool=redis]"));
  expect(
    rendered.div
      .querySelector(".dial-select")
      .style.getPropertyValue("--rotation")
  ).toBe("-120deg");
  expect(window.requestAnimationFrame).not.toHaveBeenCalled();
  rendered.cleanup();

  rendered = renderAt("/projects");
  expect(window.HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
  expect(window.HTMLMediaElement.prototype.pause).toHaveBeenCalled();
  expect(
    rendered.div
      .querySelector(".project-stage__playback")
      .getAttribute("aria-pressed")
  ).toBe("true");
  expect(
    Array.from(rendered.div.querySelectorAll(".project-stage")).every(
      stage =>
        stage.dataset.projectMotion === "settled" &&
        stage.style.getPropertyValue("--project-tilt") === "0deg" &&
        stage.style.getPropertyValue("--project-scale") === "1" &&
        stage.style.getPropertyValue("--project-shift") === "0px" &&
        stage.style.getPropertyValue("--project-gallery-shift") === "0px" &&
        stage.style.getPropertyValue("--project-opacity") === "1"
    )
  ).toBe(true);
  expect(window.requestAnimationFrame).not.toHaveBeenCalled();
  rendered.cleanup();
});

it("scrolls and focuses the destination heading during client navigation", () => {
  const {div, cleanup} = renderAt("/about");
  window.scrollTo.mockClear();

  click(div.querySelector(".site-primary-nav a[href='/projects']"));

  expect(window.location.pathname).toBe("/projects");
  expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
  expect(document.activeElement).toBe(div.querySelector(".projects-page h1"));
  expect(div.querySelector(".about-page")).toBeNull();

  cleanup();
});

it("normalizes directory URLs and noindexes unknown routes", () => {
  let rendered = renderAt("/projects/");
  expect(window.location.pathname).toBe("/projects");
  expect(rendered.div.querySelector(".projects-page")).not.toBeNull();
  expect(document.querySelector('meta[name="robots"]').content).toContain(
    "index"
  );
  rendered.cleanup();

  rendered = renderAt("/projects/unknown");
  expect(rendered.div.querySelector(".not-found h1").textContent).toContain(
    "does not exist"
  );
  expect(document.title).toBe("Page not found — Berkant Kubat");
  expect(document.querySelector('meta[name="robots"]').content).toBe(
    "noindex, nofollow"
  );
  rendered.cleanup();
});

it("contains no freelancer, agency, or lead-generation copy", () => {
  const copy = JSON.stringify(uiCopy);
  const forbidden = [
    /let['’]?s talk/i,
    /let['’]?s work/i,
    /let['’]?s build/i,
    /open to .*opportunit/i,
    /available for work/i,
    /your (product|idea)/i,
    /konuşalım/i,
    /fırsatlara açığım/i,
    /üzerinde çalıştığın (ürün|bir ürün)/i,
    /aklındaki (fikir|bir fikir)/i
  ];

  forbidden.forEach(pattern => expect(copy).not.toMatch(pattern));
});

it("exposes the page directory without waiting for a logo sequence", () => {
  const {div, cleanup} = renderAt("/?opening=C");
  expect(div.querySelector(".aperture")).toBeNull();
  expect(div.querySelector(".front").textContent).not.toMatch(/Kafka/);
  expect(
    [...div.querySelectorAll(".index-links a")].map(a => a.getAttribute("href"))
  ).toEqual(["/experience", "/projects", "/technologies"]);
  click(div.querySelector(".index-links a[href='/projects']"));
  expect(window.location.pathname).toBe("/projects");
  cleanup();
});
it("keeps direct navigation and the layers accessible with reduced motion", () => {
  reduceMotion = true;
  const {div, cleanup} = renderAt();
  expect(div.querySelector(".index-links")).not.toBeNull();
  click(div.querySelector(".stack-entry"));
  expect(div.querySelector(".chronicle-entry__summary").textContent).toContain(
    "Spring Boot"
  );
  cleanup();
});
it("keeps Kafka in context and deep links to a single project", () => {
  let current = renderAt("/about");
  expect(current.div.textContent).toContain("Kafka");
  current.cleanup();
  current = renderAt("/projects#newdrive");
  expect(current.div.querySelector(".project-chapter").id).toBe("newdrive");
  expect(current.div.querySelectorAll(".project-chapter")).toHaveLength(1);
  expect(
    current.div.querySelector(".projects-intro a[aria-current]").textContent
  ).toContain("NewDrive");
  current.cleanup();
});

it("keeps only the role, name and three destinations on the opening in both languages", () => {
  for (const lang of ["tr", "en"]) {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    const {div, cleanup} = renderAt("/");
    expect(div.querySelectorAll(".theme-switch button")).toHaveLength(2);
    expect(div.querySelector(".plates img").src).toContain("petrol");
    expect(div.querySelector(".front .identity").textContent).toBe(
      "Berkant KubatJava Backend Developer"
    );
    expect(div.querySelector(".index-links").textContent).not.toMatch(
      /deneyim|experience|Comodif|Spring Boot|ReelShelf/i
    );
    expect(div.querySelector(".tour-next").textContent.trim()).toBe(
      lang === "tr" ? "Kaydır" : "Scroll"
    );
    expect(div.querySelectorAll(".index-links a")).toHaveLength(3);
    expect(div.querySelector(".index-links .row-title").textContent).toBe(
      lang === "tr" ? "İş geçmişi" : "Work history"
    );
    expect(div.querySelector(".profile-shortcut").getAttribute("href")).toBe(
      "/about"
    );
    expect(div.querySelector(".stack-entry").getAttribute("href")).toBe(
      "/experience"
    );
    expect(
      div.querySelector(".intro-context,.status,.probe,.studio-time")
    ).toBeNull();
    cleanup();
  }
});
it("does not request motion frames until the first scroll, then only stops with reduced motion", () => {
  const root = document.createElement("div");
  root.innerHTML = '<div class="film"></div>';
  const mock = jest.spyOn(window, "Image");
  try {
    const cam = makeProjector(root, false);
    cam.draw(0);
    expect(mock).not.toHaveBeenCalled();
    cam.dispose();
    const still = makeProjector(root, true);
    still.draw(1);
    expect(mock).toHaveBeenCalledTimes(1);
    still.draw(3);
    expect(mock).toHaveBeenCalledTimes(2);
    still.dispose();
  } finally {
    mock.mockRestore();
  }
});
it("follows scroll in both directions without overshooting, catching up after slow frames", () => {
  let p = 0;
  for (const stop of [1, 2, 3, 0, 0.45, 0.11, 1]) {
    for (let i = 0; i < 240; i++) {
      const n = approach(p, stop, 1 / 60);
      expect(Math.abs(stop - n)).toBeLessThanOrEqual(Math.abs(stop - p));
      p = n;
    }
    expect(p).toBe(stop);
  }
  expect(approach(0, 1, 1.5)).toBe(1);
  expect(approach(2, 1, 1.5)).toBe(1);
  expect(approach(2, 1, -0.002)).toBe(2);
});

it("lets each inlay show a work example without leaving the page", () => {
  const {div, cleanup} = renderAt("/");
  try {
    click(div.querySelectorAll(".tour-stops button")[3]);
    const buttons = div.querySelectorAll(".dial-select button");
    expect(buttons.length).toBe(7);
    for (const b of buttons) {
      click(b);
      expect(
        div.querySelectorAll('.dial-select [aria-pressed="true"]').length
      ).toBe(1);
      expect(b.getAttribute("aria-pressed")).toBe("true");
      expect(div.querySelector(".tour-info h2").textContent).toBe(
        b.getAttribute("aria-label")
      );
      expect(
        div.querySelector(".tour-info p").textContent.length
      ).toBeGreaterThan(23);
    }
    click(buttons[3]);
    expect(div.querySelector(".tour-info p").textContent).toContain("Caffeine");
    expect(div.querySelector(".tour-link").getAttribute("href")).toBe(
      "/technologies#redis"
    );
    click(div.querySelector(".tour-prev"));
    expect(div.querySelector(".dial-select")).toBeNull();
  } finally {
    cleanup();
  }
});
it("presents the Java projects first and lets visitors explore the actual query and event branches", () => {
  for (const lang of ["tr", "en"]) {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    const {div, cleanup} = renderAt("/projects#fund-search");
    expect(
      Array.from(div.querySelectorAll(".projects-intro nav a"), a => a.hash)
    ).toEqual([
      "#reelshelf",
      "#fund-search",
      "#randevio",
      "#newdrive",
      "#tugrul"
    ]);
    expect(div.querySelector(".study code").textContent).toContain("boost 10");
    click(div.querySelectorAll(".study-options button")[2]);
    expect(div.querySelector(".study code").textContent).toContain("AUTO");
    expect(
      div.querySelector('.project-chapter a[href*="FundSearchService.java"]')
    ).not.toBeNull();
    click(div.querySelector("a[href='/projects#randevio']"));
    expect(div.querySelector(".study code").textContent).toContain(
      "AppointmentApprovedEvent"
    );
    click(div.querySelectorAll(".study-options button")[1]);
    expect(div.querySelector(".study code").textContent).toContain("reject");
    expect(div.querySelectorAll(".study [aria-pressed=true]")).toHaveLength(1);
    cleanup();
  }
});
it("keeps the tour choice after opening the full list and returning", () => {
  reduceMotion = true;
  const {div, cleanup} = renderAt("/");
  click(div.querySelectorAll(".tour-stops button")[3]);
  click(div.querySelector(".dial-select [data-id=redis]"));
  click(div.querySelector(".tour-link"));
  expect(div.querySelector(".tool-readout h2").textContent).toBe("Redis");
  click(div.querySelector("[data-tool=helm]"));
  click(div.querySelector(".site-primary-nav a[href='/']"));
  click(div.querySelectorAll(".tour-stops button")[3]);
  expect(div.querySelector(".tour-info h2").textContent).toBe("Redis");
  cleanup();
});
it("skips intermediate frames on a data-saving connection", () => {
  const root = document.createElement("div");
  root.innerHTML = '<div class="film"></div>';
  const saved = Object.getOwnPropertyDescriptor(navigator, "connection");
  Object.defineProperty(navigator, "connection", {
    configurable: true,
    value: {saveData: true}
  });
  const mock = jest.spyOn(window, "Image");
  try {
    const cam = makeProjector(root, false);
    for (let n = 0; n <= 40; n++) cam.draw(n / 40);
    expect(mock).toHaveBeenCalledTimes(1);
    cam.dispose();
  } finally {
    mock.mockRestore();
    if (saved) Object.defineProperty(navigator, "connection", saved);
    else delete navigator.connection;
  }
});
it("shows the measurement methods without fabricating a performance figure", () => {
  for (const lang of ["tr", "en"]) {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    const {div, cleanup} = renderAt("/experience");
    const story = div.querySelector(".work-case");
    expect(story.open).toBe(false);
    expect(story.querySelectorAll("p")).toHaveLength(1);
    click(story.querySelector("summary"));
    expect(story.open).toBe(true);
    expect(story.textContent).toMatch(/Grafana/);
    expect(story.textContent).toMatch(/Prometheus/);
    expect(story.textContent).toMatch(/log/);
    expect(story.textContent).not.toMatch(/p95|%|[0-9] ms/);
    cleanup();
  }
});
it("keeps manual checks and source tests distinct on every project", () => {
  for (const lang of ["tr", "en"]) {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    for (const [project, source] of Object.entries({
      reelshelf: "ReelshelfApplicationTests.java",
      randevio: "ModularityTests.java",
      newdrive: "local-storage-provider.test.ts",
      tugrul: "JsonLd.tsx"
    })) {
      const {div, cleanup} = renderAt("/projects#" + project);
      const block = div.querySelector(".project-checks");
      const sourceLink = block.querySelector('a[href*="' + source + '"]');
      expect(sourceLink).not.toBeNull();
      expect(sourceLink.textContent).toMatch(
        project === "tugrul" ? /JSON-LD/ : /test/i
      );
      expect(div.querySelector(".project-chapter__proof")).toBeNull();
      expect(
        div.querySelectorAll(".project-chapter__tags li").length
      ).toBeLessThanOrEqual(3);
      expect(block.open).toBe(false);
      click(block.querySelector("summary"));
      expect(block.open).toBe(true);
      cleanup();
    }
  }
});
it("keeps language codes in the accessible names", () => {
  const {div, cleanup} = renderAt("/");
  for (const b of div.querySelectorAll(".language-switch button")) {
    expect(b.getAttribute("aria-label")).toContain(b.textContent);
  }
  cleanup();
});
it("does not autoplay or preload the project film when data saver is on", () => {
  const old = Object.getOwnPropertyDescriptor(navigator, "connection");
  Object.defineProperty(navigator, "connection", {
    configurable: true,
    value: {saveData: true}
  });
  try {
    const {div, cleanup} = renderAt("/projects");
    const film = div.querySelector("video");
    expect(film.preload).toBe("none");
    expect(film.autoplay).toBe(false);
    expect(window.HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    cleanup();
  } finally {
    if (old) Object.defineProperty(navigator, "connection", old);
    else delete navigator.connection;
  }
});

it("pairs each numbered disk with the matching visible route in both languages", () => {
  for (const lang of ["tr", "en"]) {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    const {div, cleanup} = renderAt("/");
    const targets = div.querySelectorAll(".stack-entry");
    expect(targets).toHaveLength(3);
    div.querySelectorAll(".index-links a").forEach((row, i) => {
      expect(row.href).toBe(targets[i].href);
      expect(row.querySelector(".row-number").textContent).toBe(
        targets[i].textContent
      );
      expect(targets[i].getAttribute("aria-label")).toBe(
        targets[i].textContent +
          " " +
          row.querySelector(".row-title").textContent
      );
    });
    click(div.querySelector(".profile-shortcut"));
    expect(div.querySelector(".about-fabric time").textContent).toMatch(
      /^\d{2}:\d{2}$/
    );
    click(div.querySelector(".story-project"));
    expect(div.querySelector(".project-chapter").id).toBe("reelshelf");
    cleanup();
  }
});

it("opens ReelShelf from the illustrated link and puts the gallery before technical details", () => {
  const {div, cleanup} = renderAt("/");
  click(div.querySelector(".shelf-note"));
  const view = div.querySelector("#reelshelf");
  expect(view.querySelector(".project-name").textContent).toBe("ReelShelf");
  expect(
    view.querySelector(".project-stage").nextElementSibling.className
  ).toBe("project-chapter__details");
  cleanup();
});

it("lets visitors change the light on the coast and restore the local setting", () => {
  const {div, cleanup} = renderAt("/about");
  const initial = div.querySelector(".coast-print").dataset.light;
  const controls = div.querySelectorAll(".coast-settings button");
  for (const i of [0, 2, 1]) {
    click(controls[i]);
    expect(div.querySelector(".coast-print").dataset.light).toBe(
      ["day", initial, "night"][i]
    );
    expect(
      div.querySelectorAll(".coast-settings [aria-pressed='true']")
    ).toHaveLength(1);
  }
  cleanup();
});

it("cycles every technology by button without needing a drag", () => {
  const {div, cleanup} = renderAt("/technologies");
  const [prev, next] = div.querySelectorAll(".tool-step");
  const list = [...div.querySelectorAll(".tool-list [data-tool]")];
  const check = index =>
    expect(
      div.querySelector(".tool-list [aria-pressed='true']").dataset.tool
    ).toBe(list[index].dataset.tool);
  check(0);
  click(prev);
  check(list.length - 1);
  for (let i = 0; i < list.length; i++) {
    click(next);
    check(i);
  }
  click(next);
  check(0);
  cleanup();
});
