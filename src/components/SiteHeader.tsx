"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="absolute inset-x-0 top-0 z-10 px-5 sm:px-7">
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
                  aria-current={pathname === href ? "page" : undefined}
                  className="border-b-2 border-transparent pb-1 text-xs font-semibold tracking-widest text-text uppercase transition-colors hover:text-link aria-[current=page]:border-link sm:text-sm"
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
