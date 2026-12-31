import { useState } from "react";
import { MdOutlineEmail } from "react-icons/md";

const email = "Bvazquez1745@gmail.com";

export default function CopyEmail() {
  // null = no popup. A new id on every click replays the popup's animation
  const [popup, setPopup] = useState<{ id: number; text: string } | null>(null);

  async function copy() {
    let text = "Copied";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      text = "Couldn't copy"; // blocked, or the page isn't on https/localhost
    }
    setPopup((prev) => ({ id: (prev?.id ?? 0) + 1, text }));
  }

  const [name, domain] = email.split("@");

  return (
    <div className="relative">
      <button
        type="button"
        onClick={copy}
        className="flex gap-2"
        aria-label={`Copy my email, ${email}`}
      >
        <MdOutlineEmail size={24} className="text-accent" />
        <span className="hidden sm:block text-topbar-ink">
          {name}
          <span className="text-accent">@</span>
          {domain}
        </span>
      </button>

      {/* Always on the page, so screen readers announce the popup when it appears */}
      <div
        role="status"
        className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2"
      >
        {popup && (
          <span
            key={popup.id}
            onAnimationEnd={() => setPopup(null)}
            className="block whitespace-nowrap rounded-md bg-card text-card-ink font-semibold px-3 py-1 animate-popup motion-reduce:[--popup-shift:0px]"
          >
            {popup.text}
          </span>
        )}
      </div>
    </div>
  );
}
