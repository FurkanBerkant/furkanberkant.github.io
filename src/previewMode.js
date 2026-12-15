// A self-contained local export has no history fallback or remote assets.
export const isLocalPreview =
  typeof document !== "undefined" &&
  (window.location.protocol === "file:" ||
    document.documentElement.hasAttribute("data-offline"));
