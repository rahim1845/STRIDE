import type { ReactNode } from "react";
import NavTheme from "@/components/ui/NavTheme";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  children?: ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  light = false,
  children,
}: Props) {
  return (
    <section
      className={`${light ? "bg-bone text-graphite" : "bg-graphite text-bone"} pt-36 md:pt-44`}
    >
      {light && <NavTheme theme="light" />}
      <div className="container-site pb-16 md:pb-24">
        <p
          className={`text-data anim-rise mb-6 ${light ? "text-graphite/55" : "text-accent"}`}
        >
          {eyebrow}
        </p>
        <h1 className="text-display anim-rise anim-d1 max-w-4xl">{title}</h1>
        {description && (
          <p
            className={`anim-rise anim-d2 mt-7 max-w-xl text-lg leading-relaxed ${
              light ? "text-graphite/70" : "text-muted"
            }`}
          >
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
