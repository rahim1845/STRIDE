"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/product", label: "Product" },
  { href: "/technology", label: "Technology" },
  { href: "/app", label: "App" },
  { href: "/company", label: "Company" },
  { href: "/support", label: "Support" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lightTheme, setLightTheme] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // pages with a light top section set body[data-nav-theme="light"]
  useEffect(() => {
    const update = () =>
      setLightTheme(document.body.dataset.navTheme === "light");
    update();
    const mo = new MutationObserver(update);
    mo.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-nav-theme"],
    });
    return () => mo.disconnect();
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // dark-on-light text only when sitting at the top of a light page
  const inverted = lightTheme && !scrolled && !open;
  const textMain = inverted ? "text-graphite" : "text-bone";
  const textDim = inverted
    ? "text-graphite/55 hover:text-graphite"
    : "text-muted hover:text-bone";
  const pill = inverted
    ? "bg-graphite text-bone hover:bg-accent hover:text-graphite"
    : "bg-bone text-graphite hover:bg-accent";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-bone/[0.07] bg-graphite/75 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="container-site flex h-16 items-center justify-between md:h-[72px]"
      >
        <Link
          href="/"
          className={`font-display text-lg font-bold tracking-tight transition-colors duration-500 ${textMain}`}
          aria-label="STRIDE home"
        >
          STRIDE<span className="text-accent">.</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm tracking-wide transition-colors duration-300 ${
                    active ? textMain : textDim
                  }`}
                >
                  {l.label}
                  {active && (
                    <span
                      className={`mt-0.5 block h-px w-full ${
                        inverted ? "bg-accent-deep" : "bg-accent"
                      }`}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/product#waitlist"
            className={`hidden rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 md:inline-flex ${pill}`}
          >
            Join the waitlist
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative flex h-10 w-10 items-center justify-center md:hidden"
          >
            <span
              className={`absolute h-px w-5 transition-transform duration-300 ${
                inverted ? "bg-graphite" : "bg-bone"
              } ${
                open ? "rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              className={`absolute h-px w-5 transition-transform duration-300 ${
                inverted ? "bg-graphite" : "bg-bone"
              } ${
                open ? "-rotate-45" : "translate-y-1"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* mobile full-screen menu */}
      <div
        className={`fixed inset-0 top-16 z-40 bg-graphite transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="container-site flex flex-col gap-2 pt-10">
          {links.map((l, i) => {
            const active = pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`block py-3 font-display text-3xl font-semibold tracking-tight transition-all duration-500 ${
                    active ? "text-accent" : "text-bone"
                  } ${
                    open
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                  style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
          <li className="mt-6">
            <Link
              href="/product#waitlist"
              className={`inline-flex rounded-full bg-bone px-7 py-3 text-sm font-medium text-graphite transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: open ? "320ms" : "0ms" }}
            >
              Join the waitlist
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
