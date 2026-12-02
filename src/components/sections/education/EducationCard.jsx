// `period`, `status` e `institution` son opcionales (ej.: capacitaciones sin fecha exacta).
// `status` ("En curso" / "In progress") destaca lo que sigue vigente.
const EducationCard = ({ item }) => {
  const hasHeader = item.period || item.status;

  return (
    <div
      className={`flex h-full flex-col rounded-2xl border bg-white p-6 sm:p-7 ${
        item.status ? "border-primary/30" : "border-black/5"
      }`}
    >
      {hasHeader && (
        <div className="flex items-start justify-between gap-3 text-sm">
          {item.period && (
            <span className="font-semibold text-violet-600">{item.period}</span>
          )}
          {item.status && (
            <span className="ml-auto shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              {item.status}
            </span>
          )}
        </div>
      )}

      <h3 className="mt-3 text-xl font-bold leading-snug text-[#111]">
        {item.title}
      </h3>
      {item.institution && (
        <p className="mt-1 text-sm font-medium text-gray-500">{item.institution}</p>
      )}

      <p className="mt-4 leading-[1.7] text-[#666]">{item.description}</p>

      <ul className="mt-5 space-y-2 text-sm leading-[1.6] text-[#666]">
        {item.bullets.map((b, i) => (
          <li key={`${item.id}-${i}`} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500"
            />
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EducationCard;
