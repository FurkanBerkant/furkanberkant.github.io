import React from "react";
import {Link} from "react-router-dom";
import {SamsunTime} from "./Opening";
import ExternalLink from "./ExternalLink";
import Coast from "./Coast";
const SignatureMark = ({label}) => (
  <div className="signature-mark" role="img" aria-label={label}>
    <span aria-hidden="true">Berkant</span>
  </div>
);

const courses = [
  [
    "Introduction to Containers with Docker, Kubernetes & OpenShift",
    "https://coursera.org/share/dbb178694f1653be1e7a28429748266c"
  ],
  [
    "Introduction to DevOps",
    "https://www.coursera.org/account/accomplishments/verify/2I6UJEID4U62"
  ],
  [
    "Introduction to Agile Development and Scrum",
    "https://www.coursera.org/account/accomplishments/verify/21XNPX6KWPWD"
  ]
];

const AboutPage = ({copy, profileData, educationData, reducedMotion}) => (
  <div className="about-page route-page">
    <header className="about-intro" data-reveal>
      <div>
        <span className="route-kicker">{copy.about.kicker}</span>
        <code>{copy.about.route}</code>
      </div>
      <h1 tabIndex="-1">{copy.about.title}</h1>
      <p>{copy.about.intro}</p>
    </header>

    <section className="about-collage">
      <div className="about-essay" data-reveal>
        <p>{copy.about.story[0]}</p>
        <p>
          {copy.about.story[1]}{" "}
          <Link className="story-project" to="/projects#reelshelf">
            ReelShelf
          </Link>
          {copy.about.story[2]}
        </p>
        <p className="about-now">
          <strong>{copy.about.now}</strong> {copy.about.interests.join(" · ")}
        </p>
        <SignatureMark label={copy.about.signatureLabel} />
      </div>

      <aside className="about-fabric" data-reveal>
        <Coast reducedMotion={reducedMotion} labels={copy.about} />
        <dl>
          <div>
            <dt>{copy.about.locationLabel}</dt>
            <dd>
              <SamsunTime city={profileData.location} />
            </dd>
          </div>
          <div>
            <dt>{copy.about.educationLabel}</dt>
            <dd>
              {educationData[0].school}
              <span>{educationData[0].field}</span>
              <small>{educationData[0].period}</small>
            </dd>
          </div>
        </dl>
        <details className="course-links">
          <summary>{copy.about.courses}</summary>
          {courses.map(([title, url]) => (
            <ExternalLink key={title} href={url}>
              {title}
            </ExternalLink>
          ))}
        </details>
      </aside>
    </section>
  </div>
);
export default AboutPage;
