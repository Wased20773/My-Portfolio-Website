import RotatingTypewriter, {
  RotatingTypewriterPhrase,
} from "@/themes/shared/RotatingTypewriter";
import { useTheme } from "@/themes/ThemeProvider";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import Image from "next/image";
import { useState } from "react";
import Portrait from "../../../../public/personal/portrait.jpg";

const phrases: RotatingTypewriterPhrase[] = [
  { text: "Software Engineer", variant: "normal" },
  { text: "React Developer", variant: "highlight" },
  { text: "Full-Stack Developer", variant: "highlight" },
  { text: "UI Developer", variant: "underline" },
  { text: "Freelancer", variant: "normal" },
  { text: "Product Builder.", variant: "bold" },
];

const stars = [
  { top: "22%", left: "2%", dur: 2.3, delay: 0 },
  { top: "70%", left: "6%", dur: 3.1, delay: 0.4 },
  { top: "41%", left: "13%", dur: 1.9, delay: 1.1 },
  { top: "9%", left: "17%", dur: 2.7, delay: 0.7 },
  { top: "84%", left: "22%", dur: 3.6, delay: 1.6 },
  { top: "33%", left: "28%", dur: 2.1, delay: 0.2 },
  { top: "62%", left: "33%", dur: 2.9, delay: 1.3 },
  { top: "14%", left: "39%", dur: 3.3, delay: 0.9 },
  { top: "77%", left: "44%", dur: 2.2, delay: 0.5 },
  { top: "46%", left: "50%", dur: 3.8, delay: 1.8 },
  { top: "6%", left: "55%", dur: 2.5, delay: 0.3 },
  { top: "68%", left: "60%", dur: 1.8, delay: 1.4 },
  { top: "27%", left: "66%", dur: 3.4, delay: 0.6 },
  { top: "88%", left: "71%", dur: 2.6, delay: 1 },
  { top: "12%", left: "77%", dur: 3, delay: 1.7 },
  { top: "55%", left: "84%", dur: 2, delay: 0.1 },
  { top: "19%", left: "91%", dur: 3.5, delay: 1.2 },
  { top: "74%", left: "97%", dur: 2.4, delay: 0.8 },
];
export default function Header() {
  const { mode, setMode } = useTheme();
  const [turns, setTurns] = useState(0);
  const [prevMode, setPrevMode] = useState(mode);

  // Whenever the mode changes (orb, mobile switch, anywhere), add a half-turn
  // so the wheel always keeps spinning the same way: 0° → 180° → 360° → ...
  if (mode !== prevMode) {
    setPrevMode(mode);
    setTurns((t) => t + 1);
  }

  return (
    <>
      {/* Top Heading */}
      <nav
        aria-label="My Social links"
        className="sticky top-0 z-50 flex justify-between items-center bg-topbar px-3 py-1"
      >
        {/* Social Links */}
        <ul className="flex items-center flex-wrap gap-4">
          {/* Maybe add a dropdown button to show all my social links below w-[400px]? */}
          <li>
            <a
              className="flex gap-2"
              href="https://www.linkedin.com/in/bryan-vazquez-7657b8214"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Go to my LinkedIn"
            >
              <FaLinkedinIn size={24} className="text-[#0A66C2]" />
              <span className="hidden sm:block text-topbar-ink">LinkedIn</span>
            </a>
          </li>

          <li>
            <a
              className="flex gap-2"
              href="https://github.com/Wased20773"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Go to my GitHub"
            >
              <FaGithub size={24} className="text-topbar-ink" />
              <span className="hidden sm:block text-topbar-ink">GitHub</span>
            </a>
          </li>

          {/* TODO: Change to button when contact-me content has been created */}
          <li>
            <a className="flex gap-2" href="#">
              <MdOutlineEmail size={24} className="text-accent" />
              <span className="hidden sm:block text-topbar-ink">
                Bvazquez1745<span className="text-accent">@</span>gmail.com
              </span>
            </a>
          </li>
        </ul>
      </nav>

      <header className="mb-20 overflow-x-clip">
        {/* Introductory Heading */}
        <div className="relative isolate max-w-[1000px] mx-auto mt-1">
          {/* Stars: decoration only, fade out in light mode */}
          <div className="relative h-24 sm:h-32">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 -z-10 motion-safe:transition-opacity motion-safe:duration-700 ${
                mode === "dark" ? "opacity-100" : "opacity-0"
              }`}
            >
              {stars.map((s, i) => (
                <span
                  key={i}
                  style={
                    {
                      top: s.top,
                      left: s.left,
                      "--dur": `${s.dur}s`,
                      "--delay": `${s.delay}s`,
                    } as React.CSSProperties
                  }
                  className="absolute size-1 rounded-full bg-star shadow-[0_0_6px_var(--color-star)] motion-safe:animate-twinkle"
                />
              ))}
            </div>

            {/* Dark/Light UX button */}
            <button
              className="absolute top-2 right-5 z-10 size-20 sm:size-28 motion-safe:duration-500 motion-safe:transition-[scale] hover:scale-105 focus-visible:scale-105 ease-out"
              type="button"
              onClick={() => setMode(mode === "dark" ? "light" : "dark")}
              aria-label={
                mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
            >
              {/* Wheel: any angle, so it goes in style (Tailwind can't make a class per value) */}
              <div
                style={{ rotate: `${turns * -180}deg` }}
                className="pointer-events-none absolute inset-0 origin-[50%_250%] motion-safe:transition-[rotate] motion-safe:duration-700 ease-in-out"
              >
                {/* Moon: top of wheel */}
                <div
                  className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-500 ${
                    mode === "dark" ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src="/mode/moon.png"
                    alt=""
                    fill
                    aria-hidden="true"
                    className="object-contain [filter:var(--moon-glow)] motion-safe:animate-sway"
                  />
                </div>

                {/* Sun: bottom of wheel */}
                <div
                  className={`absolute inset-0 origin-[50%_250%] rotate-180 motion-safe:transition-opacity motion-safe:duration-500 ${
                    mode === "light" ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src="/mode/sun.png"
                    alt=""
                    fill
                    aria-hidden="true"
                    className="object-contain [filter:var(--sun-glow)] motion-safe:animate-sway"
                  />
                </div>
              </div>
            </button>
          </div>

          {/* Intro: text left, portrait right */}
          <div className="relative z-20 grid items-center gap-8 px-6 py-6 md:grid-cols-[1fr_auto]">
            {/* LEFT */}
            <div className="min-w-0">
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="border-[0.15rem] border-hero-shape-border-color motion-safe:animate-morph shape-hero absolute -left-6 -inset-y-4 -z-10 w-72 max-w-full bg-hero-shape"
                />

                <h1 className="motion-safe:animate-wipe w-fit !text-5xl text-header">
                  Bryan Vazquez
                </h1>
                <p className="!text-3xl">
                  I am a{" "}
                  <RotatingTypewriter
                    phrases={phrases}
                    pause={1500}
                    startDelay={2000}
                  />
                </p>
              </div>

              <p className="mt-10">
                Building apps to solve{" "}
                <span className="font-semibold">real problems</span>,
                type-safety, accessibility friendly, and creating seamless
                interfaces from complex problems.
              </p>
            </div>

            {/* RIGHT */}
            <Image
              src={Portrait}
              alt="Portrait of Bryan Vazquez"
              width={500}
              height={500}
              className="size-72 sm:size-80 md:size-100 justify-self-center rounded-2xl object-cover"
            />
          </div>
        </div>
      </header>
    </>
  );
}
