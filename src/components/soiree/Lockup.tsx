/**
 * Stand-in "Glitter & Goals" lettering lockup. Replace the inner markup with the
 * client artwork (keep it aria-hidden; the h1 carries the real text).
 */
export function Lockup() {
  return (
    <span className="lockup relative inline-grid leading-none" aria-hidden="true">
      <span className="font-script text-(--ink) block" style={{ fontSize: "var(--lock-script)", lineHeight: 0.82, marginLeft: "-0.04em" }}>
        Glitter
      </span>
      <span className="flex items-baseline gap-[0.18em]" style={{ fontSize: "var(--lock-deco)", marginTop: "-0.12em", paddingLeft: "var(--lock-indent)" }}>
        <span className="font-script gold-text" style={{ fontSize: "1.9em", lineHeight: 0.6 }}>&amp;</span>
        <span className="font-deco text-(--ink) tracking-[0.34em]">GOALS</span>
        <svg viewBox="0 0 60 10" className="h-[0.32em] w-[1.4em] self-center" aria-hidden="true">
          <path d="M0 5 H44 C49 1 54 1 56 5 C54 9 49 9 44 5" fill="none" stroke="var(--gold-body)" strokeWidth=".7" />
          <circle cx="58.6" cy="5" r=".9" fill="var(--gold-body)" />
        </svg>
      </span>
    </span>
  );
}
