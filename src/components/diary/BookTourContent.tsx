import Image from "next/image";
import { site } from "@/data/site";
import { guideStory } from "@/data/story";
import { WaveDivider } from "./WaveDivider";

export function BookTourContent() {
  const whatsappHref = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;
  const telHref = `tel:${site.phone.replace(/\s/g, "")}`;

  return (
    <div className="space-y-6 pb-4">
      <p className="diary-note -mt-2">{site.bookingIntro}</p>

      <div className="relative mx-auto aspect-[5/4] max-w-xs rotate-1 border-2 border-accent-yellow bg-paper p-2 shadow-page">
        <div className="relative h-full w-full overflow-hidden">
          <Image
            src={guideStory.photoUrl}
            alt=""
            fill
            className="object-cover sepia-[.15]"
            sizes="320px"
          />
        </div>
        <p className="mt-2 text-center font-hand text-sm text-ink-faint">
          {site.author} · {site.region}
        </p>
      </div>

      <p className="font-hand text-xl leading-snug text-ink">
        {guideStory.headline}
      </p>
      <p className="diary-note">{guideStory.intro}</p>

      <div>
        <h3 className="font-hand text-2xl text-ink">Walks I often lead</h3>
        <ul className="mt-3 space-y-2">
          {site.walkTypes.map((walk) => (
            <li
              key={walk}
              className="journal-card font-diary text-sm text-ink-muted"
            >
              {walk}
            </li>
          ))}
        </ul>
      </div>

      <ul className="flex flex-wrap gap-2">
        {guideStory.credentials.map((cred) => (
          <li
            key={cred}
            className="rounded border border-accent-blue/20 bg-tab-idle px-2 py-1 font-hand text-sm text-ink-muted"
          >
            {cred}
          </li>
        ))}
      </ul>

      <WaveDivider className="pt-2" />
      <div className="space-y-3 pt-2">
        <h3 className="font-hand text-2xl text-ink">Say hello</h3>
        <a
          href={`mailto:${site.email}?subject=Tour%20inquiry`}
          className="journal-card block font-hand text-lg text-accent-blue-deep hover:ring-2 hover:ring-accent-yellow/80"
        >
          Email · {site.email}
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="journal-card block font-hand text-lg text-accent-blue-deep hover:ring-2 hover:ring-accent-yellow/80"
        >
          WhatsApp · write me
        </a>
        <a
          href={telHref}
          className="journal-card block font-diary text-sm text-ink-muted hover:ring-2 hover:ring-accent-yellow/80"
        >
          Call · {site.phone}
        </a>
      </div>
    </div>
  );
}
