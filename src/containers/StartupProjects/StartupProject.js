import React, {useContext} from "react";
import "./StartupProjects.scss";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import {usePortfolio} from "../../contexts/LanguageContext";

export default function StartupProject() {
  function openUrlInNewTab(url) {
  if (!url) return;
  window.open(url, "_blank", "noopener,noreferrer");
}

  const {isDark} = useContext(StyleContext);
  const {bigProjects} = usePortfolio();
  if (!bigProjects.display) {
    return null;
  }
  return (
    <Fade bottom duration={1000} distance="20px"  fraction={0}>
      <div className="main projects-section" id="projects">
        <div>
          <h1 className="skills-heading">{bigProjects.title}</h1>
          <p
            className={
              isDark
                ? "dark-mode project-subtitle"
                : "subTitle project-subtitle"
            }
          >
            {bigProjects.subtitle}
          </p>

          <div className="projects-container">
            {bigProjects.projects.map((project, i) => {
              return (
                <div
  className={
    isDark
      ? "dark-mode project-card project-card-dark"
      : "project-card project-card-light"
  }
  onClick={() => project.footerLink?.[0] && openUrlInNewTab(project.footerLink[0].url)}
>
                  {project.image ? (
                    <div className="project-image">
                      <img
                        src={project.image}
                        alt={project.projectName}
                        className="card-image"
                        loading="lazy"
                      ></img>
                    </div>
                  ) : null}
                  <div className="project-detail">
                    <h5
                      className={isDark ? "dark-mode card-title" : "card-title"}
                    >
                      {project.projectName}
                    </h5>
                    <p
                      className={
                        isDark ? "dark-mode card-subtitle" : "card-subtitle"
                      }
                    >
                      {project.projectDesc}
                    </p>
                    {project.techStack && (
  <div className="project-tech-stack">
    {project.techStack.map((tech, i) => (
      <span key={i} className="tech-badge">{tech}</span>
    ))}
  </div>
)}
                    {project.footerLink ? (
                      <div className="project-card-footer">
                        {project.footerLink.map((link, i) => {
                          return (
                            <span
                              key={i}
                              className={
                                isDark ? "dark-mode project-tag" : "project-tag"
                              }
                              onClick={(e) => {
  e.stopPropagation();
  openUrlInNewTab(link.url);
}}
                            >
                              {link.name}
                            </span>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Fade>
  );
}
