type Props = {
  label: string;
  value: string;
  detail?: string;
  light?: boolean;
};

export default function SpecRow({ label, value, detail, light = false }: Props) {
  return (
    <div
      className={`grid grid-cols-1 gap-1 border-b py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6 ${
        light ? "border-graphite/15" : "border-bone/10"
      }`}
    >
      <div>
        <p
          className={`text-data ${light ? "text-graphite/55" : "text-muted"}`}
        >
          {label}
        </p>
        {detail && (
          <p
            className={`mt-1 text-sm ${
              light ? "text-graphite/60" : "text-muted/80"
            }`}
          >
            {detail}
          </p>
        )}
      </div>
      <p
        className={`font-mono text-base ${
          light ? "text-graphite" : "text-bone"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
