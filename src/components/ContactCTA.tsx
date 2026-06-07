import { site } from "@/data/site";

export function ContactCTA() {
  const whatsappHref = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-sand-200 bg-forest-800 py-16 text-sand-50 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 text-center md:px-6">
        <h2 className="font-display text-3xl font-semibold md:text-4xl">
          Plan your day with a local
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sand-100/85">
          Tell me your dates, group size, and interests. I&apos;ll reply with
          route ideas and a quote — no booking platform fees.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={`mailto:${site.email}`}
            className="rounded-full bg-terracotta-500 px-8 py-3 text-sm font-semibold text-white transition hover:bg-terracotta-600"
          >
            Email {site.email}
          </a>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="rounded-full border border-sand-100/30 px-8 py-3 text-sm font-semibold transition hover:bg-white/10"
          >
            Call {site.phone}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-sand-100/30 px-8 py-3 text-sm font-semibold transition hover:bg-white/10"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
