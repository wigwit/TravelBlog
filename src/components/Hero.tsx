import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={site.heroImage}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900/85 via-forest-900/60 to-forest-900/30" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-24 md:px-6 md:py-32 lg:py-40">
        <p className="text-sm font-medium uppercase tracking-widest text-terracotta-500">
          {site.region}
        </p>
        <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
          {site.tagline}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-sand-100/90">
          Curated places, honest local tips, and guided walks from someone who
          lives here — not a generic listicle.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="#contact"
            className="rounded-full bg-terracotta-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-terracotta-600"
          >
            Book a private tour
          </Link>
          <Link
            href="#map"
            className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            Explore my map
          </Link>
        </div>
      </div>
    </section>
  );
}
