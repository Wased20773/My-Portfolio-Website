import { quickLinks } from "@/data/quickLinks";

type QuickLinksProps = {
  openQuickLink: (fileName: string) => void;
  busy: boolean; // a script is sending, so nothing can be opened yet
};

export default function QuickLinks({ openQuickLink, busy }: QuickLinksProps) {
  return (
    <>
      <h2 className="text-center font-semibold text-card-alt-ink">
        Some Quick Links
      </h2>

      <nav
        aria-label="Quick links"
        className="max-w-[1200px] mx-auto px-5 mt-2 mb-10"
      >
        <ul className="flex flex-wrap justify-center gap-3 font-mono">
          {quickLinks.map((link) => (
            <li
              key={link.fileName}
              className="hover:opacity-[0.75] motion-safe:transition duration-200"
            >
              <button
                type="button"
                onClick={() => openQuickLink(link.fileName)}
                disabled={busy}
                className="rounded-md bg-card text-card-ink font-semibold px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {link.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
