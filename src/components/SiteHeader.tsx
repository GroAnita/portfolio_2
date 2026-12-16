"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [currentSection, setCurrentSection] = useState("");
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 10,
    () => false,
  );

  // Notices which landing page section is in the middle of the screen
  useEffect(() => {
    if (pathname !== "/") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setCurrentSection((current) => {
            if (isIntersecting) return target.id;
            return current === target.id ? "" : current;
          });
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document
      .querySelectorAll("#work, #contact")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  function getCurrent(href: string) {
    if (pathname === href) return "page";
    if (pathname === "/" && href === `/#${currentSection}`) return "location";
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-5 transition-colors sm:px-7 ${scrolled ? "bg-background/95" : ""}`}
    >
      <div className="flex items-end justify-between border-b border-border pt-6 pb-4 sm:pl-10">
        <Link
          href="/"
          className="font-heading text-4xl leading-none font-semibold text-heading sm:text-5xl"
        >
          GAB
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-5 sm:gap-9">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={getCurrent(href)}
                  className="border-b-2 border-transparent pb-1 text-xs font-semibold tracking-widest text-text uppercase transition-colors hover:text-link [&[aria-current]]:border-link sm:text-sm"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
