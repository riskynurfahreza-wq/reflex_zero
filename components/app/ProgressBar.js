const STAGES = [
  { id: "recognize", label: "Recognize" },
  { id: "expand", label: "Expand perspective" },
  { id: "flex", label: "Flex" },
  { id: "values", label: "Live by values" },
];

export default function ProgressBar({ active }) {
  const activeIndex = STAGES.findIndex((s) => s.id === active);
  return (
    <div className="mb-4">
      <div className="flex items-center gap-1">
        {STAGES.map((s, i) => (
          <div
            key={s.id}
            className={`h-1.5 flex-1 rounded-full transition ${
              i <= activeIndex ? "bg-brand-600" : "bg-brand-900/10"
            }`}
          />
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[9px] text-brand-900/40">
        {STAGES.map((s, i) => (
          <span key={s.id} className={i === activeIndex ? "font-medium text-brand-600" : ""}>
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}
