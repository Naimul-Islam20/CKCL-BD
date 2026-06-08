export default function SectionHeader({ eyebrow, title, action, className = "" }) {
  const titleBlock = (
    <div className={action ? "text-center sm:flex-1" : ""}>
      {eyebrow && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-primary">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold uppercase leading-tight text-secondary sm:text-3xl md:text-4xl">
        {title}
      </h2>
      <div className={`mt-5 h-[3px] w-16 bg-primary ${action ? "mx-auto sm:mx-auto" : "mx-auto"}`} />
    </div>
  );

  if (action) {
    return (
      <div className={`mb-8 md:mb-12 ${className}`}>
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-end sm:justify-between">
          {titleBlock}
          <div className="shrink-0">{action}</div>
        </div>
      </div>
    );
  }

  return (
    <div className={`mb-8 text-center md:mb-12 ${className}`}>{titleBlock}</div>
  );
}
