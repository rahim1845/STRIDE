type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  className = "",
}: Props) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p
        className={`text-data mb-5 ${light ? "text-graphite/60" : "text-accent"}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-display-sm ${light ? "text-graphite" : "text-bone"}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-6 text-lg leading-relaxed ${
            light ? "text-graphite/70" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
