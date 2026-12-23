
export default function SectionHeading({
  label,
  title,
  description
}) {
  return (
    <div className="mb-10 max-w-3xl md:mb-12">

      {label && (
        <div className="mb-4 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-px w-7 bg-blue-700"
          />

          <span className="
            text-[11px] font-semibold
            uppercase tracking-[0.18em]
            text-blue-700
          ">
            {label}
          </span>
        </div>
      )}

      <h2 className="
        text-3xl font-semibold
        tracking-tight md:text-4xl
      ">
        {title}
      </h2>

      {description && (
        <p className="
          mt-4 max-w-2xl
          text-sm leading-relaxed
          text-slate-600 md:text-base
        ">
          {description}
        </p>
      )}

    </div>
  );
}
