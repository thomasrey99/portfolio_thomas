// El color sigue significando la categoría (ver LegendItem), pero ahora
// vive en un punto: el chip queda neutro y se lee igual con muchos colores juntos.
const dotMap = {
  red: "bg-red-400",
  green: "bg-green-400",
  orange: "bg-orange-400",
  yellow: "bg-yellow-400",
  blue: "bg-blue-400",
  purple: "bg-purple-400",
};

const SkillsCard = ({ skill }) => {
  return (
    <div
      className="
        mb-[0.75rem] mr-[0.75rem] inline-flex items-center gap-2
        rounded-md border border-black/10 bg-white
        px-3 py-[0.35rem] sm:px-4 sm:py-[0.5rem]
        text-[0.95rem] font-semibold text-fontItems
        transition-colors duration-200 hover:border-primary/40
      "
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 shrink-0 rounded-full ${dotMap[skill.color] || "bg-gray-400"}`}
      />
      {skill.name}
    </div>
  );
};

export default SkillsCard;
