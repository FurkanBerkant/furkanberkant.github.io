import React from "react";
import ExternalLink from "./ExternalLink";

// Pin evidence to the reviewed revision. A test link describes only the assertions in that file.
const checks = {
  reelshelf: {
    tr: "Açılış testi",
    en: "Startup test",
    url: "https://github.com/FurkanBerkant/reelShelf/blob/2c6022849ccbcd1a931e914531cdd54a9083c754/src/test/java/com/berkant/reelshelf/ReelshelfApplicationTests.java#L6-L12"
  },
  newdrive: {
    tr: "Depolama testleri",
    en: "Storage tests",
    url: "https://github.com/FurkanBerkant/newdrive/blob/71cf3dfdce42671ca13876b27955d416043197e7/tests/local-storage-provider.test.ts#L21-L51"
  },
  randevio: {
    tr: "Modül sınırları testi",
    en: "Module boundary test",
    url: "https://github.com/FurkanBerkant/Modular-SaaS-Enterprise/blob/920562f966095161b0978eba54eaaad92f8820fd/src/test/java/pro/turkninja/saas/ModularityTests.java#L6-L12"
  },
  tugrul: {
    tr: "JSON-LD kodu",
    en: "JSON-LD source",
    url: "https://github.com/FurkanBerkant/tugrul-hukuk/blob/394b875495f5a6027320ca1fac24f47eb669cdc0/components/JsonLd.tsx#L3-L23"
  }
};
export default function ProjectChecks({project, language, technicalLink}) {
  const entry = checks[project.id];
  if (!entry) return null;
  return (
    <details className="project-checks">
      <summary>
        {language === "tr" ? "Nasıl çalışıyor?" : "How it works"}
      </summary>
      <p>{project.proof}</p>
      {technicalLink && (
        <ExternalLink href={technicalLink.url}>
          {technicalLink.label}
        </ExternalLink>
      )}
      <ExternalLink href={entry.url}>{entry[language]}</ExternalLink>
    </details>
  );
}
