import { t } from "@/libs/i18n";
import Link from "next/link";
import SkillsCard from "../about/skillsCard";

const MAX_TOOLS = 4;

// - `index` alterna el lado de la imagen.
// - Si el proyecto no tiene `img` (proyectos de cliente sin captura pública),
//   se muestra un panel con el nombre y las tecnologías en lugar de un hueco.
// - `status` (ej. "En desarrollo") es opcional.
const ProjectCard = ({ project, language, index = 0 }) => {
  const traduction = t(language, "projects");
  const reversed = index % 2 === 1;
  const tools = project.tools || [];
  const visibleTools = tools.slice(0, MAX_TOOLS);
  const hiddenCount = tools.length - visibleTools.length;

  return (
    <article
      id={`${project.id}`}
      className="mb-20 grid grid-cols-1 items-center gap-8 last:mb-0 md:grid-cols-[1.4fr_1fr] md:gap-14"
    >
      <div
        className={reversed ? "md:order-2" : ""}
        data-aos="flip-right"
        data-aos-delay="150"  
      >
        {project.img ? (
          <div className="overflow-hidden rounded-2xl">
            <img
              src={project.img}
              alt={project.name}
              loading="lazy"
              className="h-auto w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex aspect-[16/10] flex-col justify-between rounded-2xl bg-violet-50 p-8 ring-1 ring-primary/15 sm:p-10">
            <span className="text-[2rem] font-black leading-[1.05] text-primary sm:text-[2.6rem]">
              {project.name}
            </span>
            <span className="text-sm font-semibold text-primary/70">
              {tools.map((tool) => tool.name).join(", ")}
            </span>
          </div>
        )}
      </div>

      <div 
        className={`flex flex-col items-start ${reversed ? "md:order-1" : ""}`}
      >
        {project.status && (
          <span className="mb-4 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {project.status}
          </span>
        )}

        <h3 className="mb-4 text-[1.8rem] font-bold leading-tight sm:text-[2rem]">
          {project.name}
        </h3>

        <p className="mb-6 max-w-[60rem] break-words text-[1rem] leading-[1.7] text-fontItems">
          {project.sub}
        </p>

        <div className="mb-4 flex flex-wrap items-center">
          {visibleTools.map((tool) => (
            <SkillsCard key={tool.name} skill={tool} />
          ))}
          {hiddenCount > 0 && (
            <span className="mb-[0.75rem] text-sm font-semibold text-gray-500">
              +{hiddenCount}
            </span>
          )}
        </div>

        <Link
          href={`/${language}/projects/${project.id}`}
          className="inline-block cursor-pointer rounded-[5px] bg-primary px-[3rem] py-[0.8rem] text-[1rem] font-bold uppercase tracking-[1px] text-white shadow-[0_5px_15px_rgba(0,0,0,0.15)] transition-all duration-300 hover:translate-y-[-3px]"
        >
          {traduction.viewButton}
        </Link>
      </div>
    </article>
  );
};

export default ProjectCard;
