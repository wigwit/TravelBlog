import Link from "next/link";
import { site } from "@/data/site";

const nav = [
  { href: "#map", label: "Places" },
  { href: "#tips", label: "Local tips" },
  { href: "#story", label: "My story" },
  { href: "#contact", label: "Book a tour" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-sand-200/80 bg-sand-50/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link
          href="/"
          className="font-display text-xl font-semibold text-forest-900"
        >
          {site.name}
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-forest-700 transition hover:text-terracotta-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href={site.bookingUrl}
          className="shrink-0 rounded-full bg-forest-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-forest-900"
        >
          Contact
        </Link>
      </div>
    </header>
  );
}
