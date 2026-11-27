// Aceternity-style timeline: sticky dates + a gradient beam that fills on scroll (motion.jsx).
const Row = ({ role, company, year, type, location, responsibility, highlights = [], techstacks = [], index }) => (
  <li className="relative grid gap-2 pb-10 pl-8 last:pb-0 md:grid-cols-12 md:gap-8 md:pb-20 md:pl-14">
    <span data-pop className="absolute left-0 top-1 flex h-[22px] w-[22px] items-center justify-center rounded-full border bg-background">
      <span className="h-2 w-2 rounded-full bg-grad" />
    </span>

    <div className="md:col-span-3">
      <div className="flex flex-wrap items-center gap-3 md:sticky md:top-28 md:block">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{year}</p>
        {index === 0 && (
          <span className="chip border-signal/40 text-signal md:mt-3">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-grad" /> Now
          </span>
        )}
      </div>
    </div>

    <div data-fade className="md:col-span-9">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-2xl leading-tight sm:text-4xl lg:text-5xl">{role}</h3>
        {(type || location) && <p className="label">{[type, location].filter(Boolean).join(" · ")}</p>}
      </div>
      <p className="serif mt-1 text-xl sm:text-2xl md:text-3xl">
        <span className="grad-text">{company}</span>
      </p>
      {responsibility && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-foreground/80 md:mt-5 md:text-lg">{responsibility}</p>}
      {highlights.length > 0 && (
        <ul data-stagger className="mt-4 grid gap-2.5 md:mt-5 md:gap-3 lg:grid-cols-2">
          {highlights.map((h) => (
            <li key={h} className="panel p-3.5 text-[13px] leading-relaxed text-foreground/75 md:p-4 md:text-sm">
              {h}
            </li>
          ))}
        </ul>
      )}
      {techstacks.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5 md:mt-5">
          {techstacks.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      )}
    </div>
  </li>
);

const Timeline = ({ items = [] }) => (
  <ol className="relative">
    <span className="absolute bottom-0 left-[10px] top-1 w-px bg-foreground/10" />
    <span
      data-beam
      className="absolute bottom-0 left-[10px] top-1 w-[2px] origin-top -translate-x-[0.5px] shadow-[0_0_12px_hsl(var(--signal))]"
      style={{ background: "linear-gradient(180deg, hsl(var(--signal)), hsl(var(--pink)), hsl(var(--lilac)))" }}
    />
    {items.map((e, i) => (
      <Row key={e.id || e.slug || i} {...e} index={i} />
    ))}
  </ol>
);

export default Timeline;
