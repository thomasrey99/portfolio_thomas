import Title from "../title";
import ProjectCard from "./ProjectCard";
import ContentWrapper from "@/components/contentWrapper";
import { t } from "@/libs/i18n";

const Projects = ({ language }) => {
  const traduction = t(language, "projects");

  return (
    <section id="projects">
      <ContentWrapper>
        <Title
          title={traduction.section.title}
          sub={traduction.section.subtitle}
        />
        <div>
          {traduction.projects &&
            traduction.projects.map((project, index) => (
              <ProjectCard
                project={project}
                language={language}
                index={index}
                key={project.id}
              />
            ))}
        </div>
      </ContentWrapper>
    </section>
  );
};

export default Projects;
