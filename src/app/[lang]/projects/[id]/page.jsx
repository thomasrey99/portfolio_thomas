import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import SkillsCard from "@/components/sections/about/skillsCard";
import { t } from "@/libs/i18n";

const buttonBase =
  "inline-flex items-center justify-center gap-3 py-[0.8rem] px-[2.5rem] text-[1rem] uppercase tracking-[1px] font-bold rounded-[5px] shadow-[0_5px_15px_rgba(0,0,0,0.15)] transition-transform duration-300 hover:-translate-y-1";

export default async function Page({ params }) {
  const { id, lang } = await params;
  const traduction = t(lang, "projects");
  const project = traduction.projects?.find((p) => String(p.id) === String(id));

  if (!project) notFound();

  // Normaliza la ruta de la imagen para que next/image no falle
  const rawImg = typeof project.img === "string" ? project.img.trim() : "";
  const isRemote = /^https?:\/\//.test(rawImg);
  const imgSrc = !rawImg
    ? null
    : rawImg.startsWith("/") || isRemote
      ? rawImg
      : `/${rawImg}`;

  const description = project.description ?? [];
  const tools = project.tools ?? [];

  return (
    <section>
      <div className="max-w-[120rem] m-auto w-[92%]">
        <div className="py-[8rem] max-w-[60rem] mx-auto">
          {/* TITLE */}
          <div className="max-w-[50rem] mx-auto mb-[4rem]">
            <h1 className="text-[2.2rem] sm:text-[3rem] font-extrabold text-[#111] leading-[1.15]">
              {project.name}
            </h1>
          </div>

          {imgSrc && (
            <Image
              src={imgSrc}
              alt={project.name}
              width={1600}
              height={900}
              priority
              unoptimized={isRemote}
              className="w-full h-auto mb-[6rem]"
            />
          )}

          {/* OVERVIEW */}
          <div className="max-w-[50rem] mx-auto mb-[7rem]">
            <h2 className="mb-[3rem] font-bold text-[1.5rem] sm:text-[1.8rem]">
              {traduction.individual.projectOverviewTitle}
            </h2>
            <div className="text-[1rem] sm:text-[1.2rem] text-[#666] leading-[1.7] space-y-4">
              {description.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>
          </div>

          {/* TOOLS */}
          {tools.length > 0 && (
            <div className="max-w-[50rem] mx-auto mb-[7rem]">
              <h2 className="mb-[3rem] font-bold text-[1.5rem] sm:text-[1.8rem]">
                {traduction.individual.toolsTitle}
              </h2>
              <div className="flex flex-wrap">
                {tools.map((tool) => (
                  <SkillsCard key={tool.name} skill={tool} />
                ))}
              </div>
            </div>
          )}

          {/* LINKS */}
          <div className="max-w-[50rem] mx-auto">
            <h2 className="mb-[3rem] font-bold text-[1.5rem] sm:text-[1.8rem]">
              {traduction.individual.linksTitle}
            </h2>
            <div className="flex flex-wrap gap-4">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${buttonBase} bg-primary text-white`}
                >
                  <FiExternalLink className="text-[1.2rem]" aria-hidden="true" />
                  {traduction.individual.buttons.liveButton}
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${buttonBase} bg-[#111] text-white`}
                >
                  <FaGithub className="text-[1.2rem]" aria-hidden="true" />
                  {traduction.individual.buttons.githubButton}
                </a>
              )}

              <Link
                href={`/${lang}/`}
                className={`${buttonBase} bg-white text-[#111] border-2 border-primary`}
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