import React from "react";
import {Postmark} from "./Illustrations";
import {trackEvent} from "./analytics";
import {CopyMail} from "./PortfolioUI";
const ContactRow = ({label, value, href, id, onClick}) => {
  if (!href) {
    return (
      <li className="directory-row directory-row--plain">
        <span>{label}</span>
        <strong>{value}</strong>
        <i aria-hidden="true">—</i>
      </li>
    );
  }

  const external = /^https?:/.test(href);
  return (
    <li className="directory-row">
      <a
        href={href}
        download={id === "resume-contact" ? "Berkant_Kubat.pdf" : undefined}
        id={id}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
        onClick={onClick}
      >
        <span>{label}</span>
        <strong>{value}</strong>
        <i aria-hidden="true">↗</i>
      </a>
    </li>
  );
};

const ContactPage = ({copy, profileData, language}) => (
  <div className="contact-page route-page">
    <header className="contact-intro" data-reveal>
      <Postmark />
      <span className="route-kicker">{copy.contact.kicker}</span>
      <code>{copy.contact.route}</code>
      <h1 tabIndex="-1">{copy.contact.title}</h1>
      <p>{copy.contact.intro}</p>
    </header>

    <section
      className="personal-directory"
      aria-label={copy.contact.directoryLabel}
    >
      <div className="contact-line">
        <p>{copy.contact.preferred}</p>
        <CopyMail copy={copy} email={profileData.email} />
      </div>
      <ol>
        <ContactRow
          label={copy.contact.emailLabel}
          value={profileData.email}
          href={`mailto:${profileData.email}`}
          id="contact-email-card"
          onClick={() =>
            trackEvent("contact_attempt", {
              method: "email",
              placement: "contact",
              language
            })
          }
        />
        <ContactRow
          label={copy.contact.githubLabel}
          value={profileData.handle}
          href={profileData.github}
          id="profile-github-contact"
        />
        <ContactRow
          label={copy.contact.linkedinLabel}
          value="/in/berkantkubat"
          href={profileData.linkedin}
          id="profile-linkedin-contact"
        />
        <ContactRow
          label={copy.contact.resumeLabel}
          value="Berkant_KUBAT.pdf"
          href={profileData.resume}
          id="resume-contact"
        />
        <ContactRow
          label={copy.contact.locationLabel}
          value={profileData.location}
        />
      </ol>
    </section>
  </div>
);
export default ContactPage;
