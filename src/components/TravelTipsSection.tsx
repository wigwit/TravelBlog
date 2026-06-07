import { travelTips } from "@/data/tips";

export function TravelTipsSection() {
  return (
    <section
      id="tips"
      className="scroll-mt-20 border-t border-sand-200 bg-sand-100/50 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="section-heading">Local travel setup</h2>
        <p className="section-sub">
          Numbers and habits I share with every guest before day one. Update
          these for your destination in{" "}
          <code className="rounded bg-white px-1.5 py-0.5 text-sm">
            src/data/tips.ts
          </code>
          .
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {travelTips.map((group) => (
            <article key={group.id} className="card">
              <h3 className="font-display text-xl font-semibold text-forest-900">
                {group.title}
              </h3>
              <dl className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-0.5 border-b border-sand-100 pb-3 last:border-0 last:pb-0 sm:flex-row sm:justify-between sm:gap-4"
                  >
                    <dt className="text-sm font-medium text-forest-700">
                      {item.label}
                    </dt>
                    <dd className="text-sm text-forest-900 sm:text-right">
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-terracotta-600 underline-offset-2 hover:underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="font-mono text-[0.9rem]">
                          {item.value}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
