import Link from "next/link";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/product", label: "STRIDE One" },
      { href: "/product#specs", label: "Specifications" },
      { href: "/product#safety", label: "Safety" },
      { href: "/product#faq", label: "FAQ" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/company", label: "Mission" },
      { href: "/technology", label: "Technology" },
      { href: "/company#careers", label: "Careers" },
      { href: "/company#press", label: "Press" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/support", label: "Help center" },
      { href: "/app", label: "STRIDE app" },
      { href: "/support#warranty", label: "Warranty" },
      { href: "/support#contact", label: "Contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-bone/[0.07] bg-graphite">
      <div className="container-site pb-10 pt-16 md:pt-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="font-display text-lg font-bold tracking-tight text-bone"
            >
              STRIDE<span className="text-accent">.</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Designed for the 40 million people the mobility industry forgot.
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-data mb-5 text-muted">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-bone/80 transition-colors duration-300 hover:text-accent"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-bone/[0.07] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} STRIDE Mobility Pvt. Ltd.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="font-mono text-xs text-muted transition-colors hover:text-bone"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="font-mono text-xs text-muted transition-colors hover:text-bone"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
