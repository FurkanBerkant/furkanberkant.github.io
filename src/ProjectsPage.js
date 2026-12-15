import React from "react";
import ExternalLink from "./ExternalLink";
import {Link, useLocation} from "react-router-dom";
import ProjectStudy from "./ProjectStudy";
import ProjectMedia from "./ProjectMedia";
import ProjectChecks from "./ProjectChecks";
import {systemProjects} from "./portfolioData";
import {systemProjectsTr} from "./portfolioData.tr";
const ProjectChapter = ({project, copy, reducedMotion, layout, language}) => {
  const technicalLink =
    project.id !== "fund-search" &&
    project.links.find(link => link.url.includes("/blob/"));
  const links = project.links.filter(link => link !== technicalLink);
  return (
    <article
      className={`project-chapter project-chapter--${project.kind} project-chapter--${layout}`}
      id={project.id}
      data-layout={layout}
    >
      <header className="project-chapter__marker" data-reveal>
        <span>{project.number}</span>
        <p>{project.type || project.kicker}</p>
        <time>{project.year || "source"}</time>
      </header>

      {project.kind === "visual" && (
        <>
          <h2 className="project-name">{project.title}</h2>
          <ProjectMedia
            project={project}
            copy={copy}
            reducedMotion={reducedMotion}
          />
        </>
      )}
      <div className="project-chapter__details" data-reveal>
        {project.kind === "study" && (
          <div>
            <span>{copy.projects.detailsLabel}</span>
            <h2>{project.title}</h2>
          </div>
        )}
        <div className="project-chapter__narrative">
          <p>{project.description}</p>
          {project.kind === "study" && (
            <ProjectStudy id={project.id} language={language} />
          )}
          {project.id === "fund-search" && project.proof && (
            <p className="project-chapter__proof">
              <span>{copy.projects.proofLabel}</span>
              {project.proof}
            </p>
          )}
          <ProjectChecks
            project={project}
            language={language}
            technicalLink={technicalLink}
          />
        </div>
        <ul
          className="project-chapter__tags"
          aria-label={copy.projects.technologyLabel}
        >
          {project.tags.map(tag => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <nav
          className="project-chapter__links"
          aria-label={copy.projects.sourceLabel}
        >
          {links.map(link => (
            <ExternalLink key={link.url} href={link.url}>
              {link.label}
            </ExternalLink>
          ))}
        </nav>
      </div>
    </article>
  );
};

const projectLayouts = {
  reelshelf: "feature",
  newdrive: "split",
  tugrul: "panorama"
};

const ProjectsPage = ({
  copy,
  visualProjectsData,
  profileData,
  reducedMotion,
  language
}) => {
  const fragment = useLocation().hash.slice(1);
  const studies = language === "tr" ? systemProjectsTr : systemProjects;
  const projects = [
    ...visualProjectsData.map(project => ({...project, kind: "visual"})),
    ...studies.map(project => ({...project, kind: "study"}))
  ].sort((a, b) => Number(a.number) - Number(b.number));

  const index = Math.max(
    0,
    projects.findIndex(p => p.id === fragment)
  );
  const project = projects[index];
  return (
    <div className="projects-page route-page">
      <header className="projects-intro" data-reveal>
        <div>
          <span className="route-kicker">{copy.projects.kicker}</span>
          <code>{copy.projects.route}</code>
        </div>
        <h1 tabIndex="-1">{copy.projects.title}</h1>

        <nav aria-label={copy.projects.archiveLabel}>
          {projects.map(item => (
            <Link
              aria-current={item.id === project.id ? "page" : undefined}
              to={"/projects#" + item.id}
              key={item.id}
            >
              <span>{item.number}</span>
              {item.title}
            </Link>
          ))}
        </nav>
      </header>

      <section
        className="project-archive"
        aria-label={copy.projects.archiveLabel}
      >
        <ProjectChapter
          project={project}
          copy={copy}
          reducedMotion={reducedMotion}
          layout={projectLayouts[project.id] || "study"}
          language={language}
          key={project.id}
        />
      </section>

      <ExternalLink className="projects-page__all" href={profileData.github}>
        {copy.projects.allProjects}
      </ExternalLink>
    </div>
  );
};
export default ProjectsPage;
