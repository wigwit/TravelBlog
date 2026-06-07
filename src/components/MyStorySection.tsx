import Image from "next/image";
import { guideStory } from "@/data/story";

export function MyStorySection() {
  return (
    <section
      id="story"
      className="scroll-mt-20 border-t border-sand-200 bg-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg lg:sticky lg:top-24">
            <Image
              src={guideStory.photoUrl}
              alt="Tour guide portrait"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <h2 className="section-heading">{guideStory.headline}</h2>
            <p className="mt-4 text-lg leading-relaxed text-forest-700/90">
              {guideStory.intro}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {guideStory.credentials.map((cred) => (
                <li
                  key={cred}
                  className="rounded-full border border-sand-200 bg-sand-50 px-3 py-1 text-xs font-medium text-forest-800"
                >
                  {cred}
                </li>
              ))}
            </ul>

            <ol className="mt-10 space-y-8 border-l-2 border-terracotta-500/30 pl-6">
              {guideStory.highlights.map((item) => (
                <li key={item.year} className="relative">
                  <span className="absolute -left-[calc(1.5rem+5px)] top-1 h-2.5 w-2.5 rounded-full bg-terracotta-500" />
                  <p className="text-sm font-semibold uppercase tracking-wide text-terracotta-600">
                    {item.year}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-forest-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-forest-700/85">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
