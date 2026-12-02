import SkillsCard from "../about/skillsCard";

// La línea de tiempo sí es una secuencia real (cronología), por eso se usa riel + puntos.
// Los roles vigentes llevan `status` en el JSON ("Actual" / "Current") y se destacan.
const ExperienceContent = ({ experiences }) => {
  return (
    <ol className="relative ml-1 w-full max-w-3xl border-l-2 border-violet-200 sm:ml-0">
      {experiences.map((exp) => {
        const isCurrent = Boolean(exp.status);

        return (
          <li key={exp.id} className="relative pb-14 pl-6 last:pb-0 sm:pl-12">
            <span
              aria-hidden="true"
              className={`absolute -left-[9px] top-8 h-4 w-4 rounded-full border-2 ${
                isCurrent
                  ? "border-primary bg-primary"
                  : "border-violet-300 bg-white"
              }`}
            />

            <article
              className={`rounded-2xl border bg-white p-6 sm:p-8 ${
                isCurrent ? "border-primary/30" : "border-black/5"
              }`}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-violet-600">
                <span>{exp.period}</span>
                {isCurrent && (
                  <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs text-white">
                    {exp.status}
                  </span>
                )}
              </div>

              <h3 className="mt-3 text-[1.4rem] font-bold leading-tight text-[#111] sm:text-2xl">
                {exp.role}
              </h3>
              <p className="mt-1 font-medium text-gray-500">{exp.company}</p>

              <p className="mt-4 text-[1rem] leading-[1.7] text-[#555] sm:text-[1.05rem]">
                {exp.description}
              </p>

              <ul className="mt-5 space-y-2">
                {exp.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-[1rem] leading-[1.6] text-[#555]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="-mb-3 mt-6 flex flex-wrap border-t border-black/5 pt-5">
                {exp.skills.map((skill) => (
                  <SkillsCard skill={skill} key={skill.name} />
                ))}
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
};

export default ExperienceContent;
