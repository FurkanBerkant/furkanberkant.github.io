import React from "react";

// Fixed teaching examples. All transitions are local, with no backend calls.
const cases = {
  "fund-search": {
    tr: {
      label: "Örnek aramalar",
      options: ["Tam kod", "Kod başı", "Yazım hatası"],
      notes: [
        "Tam kod eşleşmesine sorguda en yüksek ağırlığı verdim.",
        "Kodun ilk iki harfiyle başlayan fonlar da aramaya dahil olur.",
        "Fon adında tek harf eksik olsa bile yaklaşık eşleşme ilgili adı bulabilir."
      ],
      left: "Arama",
      right: "Örnek kayıt"
    },
    en: {
      label: "Example searches",
      options: ["Exact code", "Prefix", "Typo"],
      notes: [
        "An exact code match has the highest boost in the query.",
        "A prefix search also considers codes that start with these two letters.",
        "Fuzzy matching can find a fund name even when a letter is missing."
      ],
      left: "Query",
      right: "Sample entry"
    },
    steps: [
      ["LUM", "LUM", "term", "boost 10"],
      ["LU", "LUM", "prefix", "boost 5"],
      ["Lumna", "Lumina", "match", "fuzziness AUTO"]
    ]
  },
  randevio: {
    tr: {
      label: "Randevu simülasyonu",
      options: ["Onayla", "Reddet"],
      notes: [
        "Faturalama modülü onay olayını alıp konsola yazar. Gerçek ödeme alınmaz.",
        "Randevunun durumu kaydedilir. Onay olayı yayımlanmadığı için dinleyici çalışmaz."
      ],
      left: "Randevu",
      right: "Faturalama",
      approved: ["Onaylandı", "Olay geldi"],
      declined: ["Reddedildi", "Olay yok"]
    },
    en: {
      label: "Booking simulation",
      options: ["Approve", "Decline"],
      notes: [
        "Billing logs the approval event to the console. No payment is processed.",
        "The new status is saved. No approval event is published, so the listener does not run."
      ],
      left: "Appointment",
      right: "Billing",
      approved: ["Approved", "Received"],
      declined: ["Declined", "No event"]
    }
  }
};

function Relay({active}) {
  return (
    <svg aria-hidden="true" className="relay" viewBox="0 0 100 50">
      <path
        d="M2 25H98"
        stroke="currentColor"
        opacity=".45"
        strokeDasharray="2 4"
      />
      {active ? (
        <>
          <path
            d="M2 25H90M83 18L90 25L83 32"
            stroke="currentColor"
            fill="none"
          />
          <circle
            className="relay-light"
            cx="8"
            cy="25"
            r="4"
            fill="currentColor"
          />
        </>
      ) : (
        <path
          d="M44 19L56 31M44 31L56 19"
          stroke="currentColor"
          fill="none"
          strokeWidth="2"
        />
      )}
    </svg>
  );
}

export default function ProjectStudy({id, language}) {
  const [index, setIndex] = React.useState(0);
  const example = cases[id],
    copy = example[language];
  const fund = Boolean(example.steps);
  const active = fund || index === 0;
  const [a, b, method, value] = fund
    ? example.steps[index]
    : active
    ? copy.approved
    : copy.declined;
  return (
    <div className="project-stage study" data-reveal>
      <div className="study-heading">
        <span>{copy.label}</span>
        <span>
          0{index + 1} / 0{copy.options.length}
        </span>
      </div>
      <div className="study-options" role="group" aria-label={copy.label}>
        {copy.options.map((label, i) => (
          <button
            type="button"
            key={label}
            onClick={() => setIndex(i)}
            aria-pressed={i === index}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="study-diagram" key={index}>
          <span>
            <small>{copy.left}</small>
            <b>{a}</b>
          </span>
          <Relay active={active} />
          <span>
            <small>{copy.right}</small>
            <b>{b}</b>
          </span>
        </div>
        <code>
          {fund
            ? method + " · " + value
            : active
            ? "AppointmentApprovedEvent"
            : "appointment.reject()"}
        </code>
        <p>{copy.notes[index]}</p>
      </div>
    </div>
  );
}
