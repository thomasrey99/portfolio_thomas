"use client";
import SkillsCard from "@/components/sections/about/skillsCard";
import { t } from "@/libs/i18n";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";

export default function Page() {
  const { id, lang } = useParams();
  const traduction = t(lang, "projects");
  const project = traduction.projects?.find((p) => String(p.id) === String(id));

  if (!project) notFound();

  return (
    <section>
      <div className="m-auto w-[92%] max-w-[120rem]">
        <div className="mx-auto max-w-[60rem] py-[8rem]">
          {/* Imagen opcional: los proyectos de cliente pueden no tener captura pública */}
          {project.img && (
            <img
              src={project.img}
              className="mb-[6rem] w-full rounded-2xl ring-1 ring-black/10"
              alt={project.name}
            />
          )}

          {/* OVERVIEW */}
          <div className="mx-auto mb-[7rem] max-w-[50rem]">
            {project.status && (
              <span className="mb-4 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {project.status}
              </span>
            )}
            <h1 className="mb-[2rem] text-[2rem] font-bold leading-tight sm:text-[2.4rem]">
              {project.name}
            </h1>
            <h2 className="mb-[2rem] text-[1.5rem] font-bold sm:text-[1.8rem]">
              {traduction.individual.projectOverviewTitle}
            </h2>

            <div className="space-y-4 text-[1rem] leading-[1.7] text-[#666] sm:text-[1.2rem]">
              {project.description.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>
          </div>

          {/* TOOLS */}
          <div className="mx-auto mb-[7rem] max-w-[50rem]">
            <h2 className="mb-[3rem] text-[1.5rem] font-bold sm:text-[1.8rem]">
              {traduction.individual.toolsTitle}
            </h2>

            <div className="flex flex-wrap">
              {project.tools.map((tool) => (
                <SkillsCard key={tool.name} skill={tool} />
              ))}
            </div>
          </div>

          {/* LINKS */}
          <div className="mx-auto max-w-[50rem]">
            <h2 className="mb-[3rem] text-[1.5rem] font-bold sm:text-[1.8rem]">
              {traduction.individual.linksTitle}
            </h2>

            <div className="flex flex-wrap gap-4">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-[5px] bg-primary px-[4rem] py-[0.8rem] text-[1rem] font-bold uppercase tracking-[1px] text-white shadow-[0_5px_15px_rgba(0,0,0,0.15)] transition-transform hover:-translate-y-1"
                >
                  {traduction.individual.buttons.liveButton}
                </a>
              )}

              <Link
                href={`/${lang}/#projects`}
                className="inline-block rounded-[5px] border-2 border-primary bg-white px-[4rem] py-[0.8rem] text-[1rem] font-bold uppercase tracking-[1px] text-[#111] shadow-[0_5px_15px_rgba(0,0,0,0.15)] transition-transform hover:-translate-y-1"
              >
                {traduction.individual.buttons.backButton}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
