import { travelTips } from "@/data/tips";

export function TipsContent() {
  return (
    <div className="space-y-8 pb-4">
      <p className="diary-note -mt-2">
        Read this before you land — emergency lines, SIMs, hotels, and habits
        that save a day.
      </p>

      {travelTips.map((group) => (
        <article key={group.id}>
          <h3 className="font-hand text-2xl text-ink">{group.title}</h3>
          <dl className="mt-3 space-y-2">
            {group.items.map((item) => (
              <div
                key={item.label}
                className="journal-card flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4"
              >
                <dt className="font-hand text-lg text-ink-muted">{item.label}</dt>
                <dd className="font-diary text-sm text-ink sm:text-right">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-diary decoration-wavy"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span>{item.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}
