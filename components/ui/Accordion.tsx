type Item = { q: string; a: string };

export default function Accordion({
  items,
  light = false,
}: {
  items: Item[];
  light?: boolean;
}) {
  const border = light ? "border-graphite/15" : "border-bone/10";
  const qColor = light ? "text-graphite" : "text-bone";
  const aColor = light ? "text-graphite/70" : "text-muted";
  return (
    <div className={`border-t ${border}`}>
      {items.map((item) => (
        <details key={item.q} className={`group border-b ${border}`}>
          <summary
            className={`flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-lg font-medium ${qColor} [&::-webkit-details-marker]:hidden`}
          >
            {item.q}
            <span
              aria-hidden="true"
              className={`relative block h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-45`}
            >
              <span
                className={`absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 ${
                  light ? "bg-graphite/60" : "bg-bone/60"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 ${
                  light ? "bg-graphite/60" : "bg-bone/60"
                }`}
              />
            </span>
          </summary>
          <p
            className={`max-w-2xl pb-6 leading-relaxed group-open:animate-[answer-in_0.35s_ease_both] ${aColor}`}
          >
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
