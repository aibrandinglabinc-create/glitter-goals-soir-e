/**
 * Stand-in "Glitter & Goals" lettering lockup. Replace the inner markup with the
 * client artwork (keep the screen-reader text).
 */
export function Lockup({ size = "lg" }: { size?: "lg" | "sm" }) {
  const big = size === "lg";
  return (
    <span className="relative inline-flex flex-col items-center leading-none" aria-hidden="true">
      <span className="flex items-end">
        <span
          className="font-script text-(--ink) [text-shadow:0_1px_0_rgba(255,255,255,.6)]"
          style={{ fontSize: big ? "clamp(4.6rem, min(15vw, 17svh), 11rem)" : "clamp(3rem,8vw,5rem)", lineHeight: 0.8 }}
        >
          Glitter
        </span>
        <span
          className="font-script gold-text -ml-[0.02em] -mb-[0.1em] [filter:drop-shadow(0_1px_0_rgba(80,55,20,.35))]"
          style={{ fontSize: big ? "clamp(3.8rem, min(11vw, 13svh), 8.5rem)" : "clamp(2rem,5vw,3rem)" }}
        >
          &amp;
        </span>
      </span>
      <span className="mt-[0.35em] flex items-center gap-[0.6em]" style={{ fontSize: big ? "clamp(1.5rem, min(4vw, 5svh), 3rem)" : "1.4rem" }}>
        <Flourish />
        <span className="font-deco text-(--ink) tracking-[0.42em] pl-[0.42em]">GOALS</span>
        <Flourish flip />
      </span>
    </span>
  );
}

function Flourish({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 80 12" className="h-[0.45em] w-[1.8em]" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <defs>
        <linearGradient id="fl" x1="0" x2="1">
          <stop offset="0" stopColor="#b8955a" stopOpacity="0" />
          <stop offset=".7" stopColor="#c9a86c" />
          <stop offset="1" stopColor="#f4e5c2" />
        </linearGradient>
      </defs>
      <path d="M0 6 H62 M62 6 C68 1 74 1 76 6 C74 11 68 11 62 6 Z" fill="none" stroke="url(#fl)" strokeWidth=".8" />
      <circle cx="79" cy="6" r="1" fill="#f4e5c2" />
    </svg>
  );
}
