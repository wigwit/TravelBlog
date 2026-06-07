import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-sand-200 bg-forest-900 text-sand-100">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <p className="font-display text-lg">{site.name}</p>
        <p className="mt-1 text-sm text-sand-200/70">{site.region}</p>
        <p className="mt-6 text-sm text-sand-200/60">
          © {new Date().getFullYear()} {site.name}. Template — customize in{" "}
          <code className="text-sand-100/80">src/data/</code>.
        </p>
      </div>
    </footer>
  );
}
