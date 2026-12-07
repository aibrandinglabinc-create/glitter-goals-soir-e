import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import paper from "@/assets/paper.webp.asset.json";
import silk from "@/assets/silk.webp.asset.json";
import { Seal } from "@/components/soiree/Monogram";
import { Lockup } from "@/components/soiree/Lockup";
import { Glitter } from "@/components/soiree/Glitter";
import { SignupForm } from "@/components/soiree/SignupForm";

const TITLE = "Save the Date | Glitter & Goals Vision Board Soirée";
const DESC = "Sunday, January 17, 2027. A luxury vision board experience by Lynn's Angel Foundation. Add your name to the list.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: paper.url, type: "image/webp" }],
  }),
  component: Index,
});

const ITEMS = [
  { t: "Inspiring Speakers", a: "Speakers", d: "Hear perspectives that challenge you to think bigger and get intentional about the goals you choose for 2027." },
  { t: "Curated Experiences", a: "Experiences", d: "Make space for reflection, creativity, and meaningful conversation throughout the soirée." },
  { t: "Vision Board Creation", a: "Creation", d: "Create a personal vision board that captures what you want to build, pursue, or prioritize in 2027. Use it as a visual reminder of where you're headed and what you want to act on first." },
  { t: "Luxury Giveaways", a: "Giveaways", d: "Enjoy the chance to receive a luxury giveaway during the event." },
  { t: "Gourmet Bites & Sips", a: "Sips", d: "Enjoy gourmet bites and sips as you create your vision board and connect with fellow guests." },
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const ramp = (p: number, a: number, b: number) => ease(clamp((p - a) / (b - a)));
const win = (p: number, a: number, b: number, c: number, d: number) => Math.min(ramp(p, a, b), 1 - ramp(p, c, d));

// timeline (0..1 over ~5 screens)
const EX_START = 0.46, EX_END = 0.82;

function Index() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set(); mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = root.current, tr = track.current;
    if (!el || !tr) return;
    let cur = 0, raf = 0;
    const loop = () => {
      const max = tr.offsetHeight - window.innerHeight;
      const target = max > 0 ? clamp(window.scrollY / max) : 0;
      cur += (target - cur) * 0.12;
      if (Math.abs(target - cur) < 0.0002) cur = target;
      const p = cur;
      const s = el.style;
      s.setProperty("--arrive", String(1 - ramp(p, 0.0, 0.06)));
      s.setProperty("--flap", String(ramp(p, 0.03, 0.13)));
      s.setProperty("--rise", String(ramp(p, 0.11, 0.2)));
      s.setProperty("--grow", String(ramp(p, 0.17, 0.25)));
      s.setProperty("--env", String(1 - ramp(p, 0.2, 0.26)));
      const stages = [win(p, 0.23, 0.28, 0.4, 0.44), win(p, 0.43, 0.47, 0.8, 0.84), ramp(p, 0.84, 0.9)];
      el.querySelectorAll<HTMLElement>("[data-stage]").forEach((n, i) => {
        const v = stages[i] ?? 0;
        n.style.setProperty("--v", v.toFixed(4));
        n.style.pointerEvents = v > 0.5 ? "auto" : "none";
        n.style.visibility = v < 0.001 ? "hidden" : "visible";
      });
      const local = clamp((p - EX_START) / (EX_END - EX_START)) * ITEMS.length;
      const idx = Math.min(ITEMS.length - 1, Math.floor(local));
      el.querySelectorAll<HTMLElement>("[data-item]").forEach((n, i) => {
        const f = local - i; // 0..1 within item
        const v = i === 0 ? 1 - ramp(f, 0.88, 1.06) : i === ITEMS.length - 1 ? ramp(f, -0.06, 0.12) : win(f, -0.06, 0.12, 0.88, 1.06);
        n.style.setProperty("--iv", v.toFixed(4));
        n.style.setProperty("--iy", ((f - 0.5) * -24).toFixed(2));
      });
      if (idx !== activeRef.current) { activeRef.current = idx; setActive(idx); }
      raf = requestAnimationFrame(loop);
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(loop); };
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("visibilitychange", onVis); };
  }, [reduced]);

  const jumpToForm = useCallback(() => {
    const focus = () => document.getElementById("firstName")?.focus({ preventScroll: true });
    if (reduced) { document.getElementById("close")?.scrollIntoView(); focus(); return; }
    const tr = track.current;
    if (!tr) return;
    window.scrollTo({ top: tr.offsetHeight - window.innerHeight, behavior: "smooth" });
    window.setTimeout(focus, 1400);
  }, [reduced]);

  const v = (name: string) => `var(--${name}, 0)`;

  return (
    <div ref={root} className={`relative text-(--ink) ${reduced ? "rm" : ""}`} style={{ "--arrive": 1, "--env": 1 } as CSSProperties}>
      <a href="#close" onClick={(e) => { e.preventDefault(); jumpToForm(); }} className="gold-btn fixed right-4 top-4 z-50 inline-flex items-center sm:right-8 sm:top-7">
        Add Me to the List
      </a>

      <div ref={track} className="track relative" style={{ height: "500svh" }}>
        <div className="pin sticky top-0 h-svh w-full overflow-hidden bg-(--silk-lo)">
          {/* silk lining, the deepest plane */}
          <div className="absolute inset-[-6%]" style={{ transform: `scale(calc(1.12 - ${v("flap")} * .08)) translateY(calc(${v("grow")} * -3%))` }}>
            <img src={silk.url} alt="" className="h-full w-full object-cover" fetchPriority="low" decoding="async" />
            <div className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 15% 10%, transparent 30%, rgba(20,8,45,.75) 100%)" }} />
          </div>

          {/* the card that becomes the page */}
          <div
            className="card absolute grain overflow-hidden"
            style={{
              inset: `calc((1 - ${v("grow")}) * 9%) calc((1 - ${v("grow")}) * 8%)`,
              transform: `translateY(calc((1 - ${v("rise")}) * 62%))`,
              boxShadow: "0 40px 90px -30px rgba(20,8,45,.7)",
              background: `linear-gradient(160deg, var(--pearl) 0%, var(--ivory) 55%, var(--bone) 100%)`,
            }}
          >
            <img src={paper.url} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-multiply" decoding="async" />
            <div className="hairline-grid absolute inset-0 opacity-60" />
            <div className="glitter-layer absolute inset-0"><Glitter density={0.7} /></div>

            <main>
              {/* static arrival for reduced motion only */}
              <section aria-label="Save the date" className="arrival-static hidden min-h-svh flex-col items-center justify-center gap-6 px-6 text-center">
                <ArrivalCopy />
              </section>

              {/* 2. Promise */}
              <section data-stage aria-labelledby="promise-h" className="stage flex items-center px-6 sm:px-[8%]">
                <div className="relative mx-auto grid w-full max-w-[1200px] gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
                  <div>
                    <p className="label label-rule">The Promise</p>
                    <h2 id="promise-h" className="didone mt-6" style={{ fontSize: "clamp(2.6rem, 6.4vw, 6.2rem)" }}>
                      Frame your <span className="accent">future</span> for a powerful 2027
                    </h2>
                  </div>
                  <div className="self-end text-[1.15rem] leading-relaxed text-(--ink-soft) sm:text-[1.35rem]">
                    <p className="italic">Glitter &amp; Goals is a luxury vision board experience designed to help you clarify your vision, set bold goals, and frame your future for a powerful 2027.</p>
                    <p className="mt-5 italic">Take time to get specific about what you want to create in the year ahead. Reflect on what matters most to you, give those priorities a place on your vision board, and identify the first steps you can take to bring them to life.</p>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-(--silk-lo) py-4 text-center sm:py-6">
                  <p className="font-label text-[0.65rem] tracking-[0.5em] text-(--gold-hi) sm:text-xs">DREAM | PLAN | CREATE | EXECUTE</p>
                </div>
              </section>

              {/* 3. What to Expect */}
              <section data-stage aria-labelledby="expect-h" className="stage px-6 sm:px-[8%]">
                <p aria-hidden="true" className="didone ghost pointer-events-none absolute -left-[2%] bottom-[4%] select-none whitespace-nowrap" style={{ fontSize: "clamp(6rem, 22vw, 22rem)" }}>Expect</p>
                <div className="relative mx-auto grid h-full w-full max-w-[1200px] content-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                  <div>
                    <p className="label label-rule">An evening in five movements</p>
                    <h2 id="expect-h" className="didone mt-5" style={{ fontSize: "clamp(2.2rem, 4.6vw, 4.4rem)" }}>
                      What to <span className="accent">Expect</span>
                    </h2>
                    <ul className="mt-8 hidden border-t border-(--hair) lg:block" aria-hidden="true">
                      {ITEMS.map((it, i) => (
                        <li key={it.t} className="flex items-center justify-between border-b border-(--hair) py-3 font-label text-[0.7rem] uppercase tracking-[0.28em] transition-colors duration-700"
                          style={{ color: i === active ? "var(--ink)" : "color-mix(in oklab, var(--ink) 45%, transparent)" }}>
                          {it.t}
                          <span className="h-px transition-all duration-700" style={{ width: i === active ? 40 : 0, background: "var(--gold)" }} />
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ul className="relative min-h-[46svh] lg:min-h-[420px]">
                    {ITEMS.map((it) => (
                      <li key={it.t} data-item className="expect-item absolute inset-0 flex flex-col justify-center"
                        style={{ opacity: "var(--iv, 0)", filter: "blur(calc((1 - var(--iv, 0)) * 10px))", transform: "translateY(calc(var(--iy, 0) * 1px))", letterSpacing: "calc((1 - var(--iv, 0)) * 0.04em)" }}>
                        <h3 className="didone" style={{ fontSize: "clamp(2.4rem, 6vw, 5.6rem)" }}>
                          {it.t.replace(it.a, "")}<span className="accent">{it.a}</span>
                        </h3>
                        <p className="mt-6 max-w-[34ch] text-[1.2rem] italic leading-relaxed text-(--ink-soft) sm:text-[1.45rem]">{it.d}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 4. Close */}
              <section id="close" data-stage aria-labelledby="close-h" className="stage flex flex-col overflow-y-auto">
                <div className="mx-auto grid w-full max-w-[1200px] flex-1 content-center gap-8 px-6 pt-20 pb-8 sm:px-[8%] lg:grid-cols-[1fr_1fr] lg:gap-20">
                  <div>
                    <p className="label label-rule">Save the Date</p>
                    <h2 id="close-h" className="didone mt-5" style={{ fontSize: "clamp(2rem, 4.4vw, 4.2rem)", lineHeight: 1.02 }}>
                      A Sophisticated Vision Board Experience with Purpose, <span className="accent">Beauty</span> &amp; Impact.
                    </h2>
                  </div>
                  <div className="self-end"><SignupForm /></div>
                </div>
                <div className="relative bg-(--silk-lo) px-6 py-5 sm:px-[8%] sm:py-7">
                  <div className="mx-auto flex max-w-[1200px] flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-label text-[0.7rem] tracking-[0.4em] text-(--pearl)">LYNN'S ANGEL FOUNDATION</p>
                    <p className="font-label text-[0.7rem] tracking-[0.4em] text-(--gold-hi)">TICKET SALES COMING SOON</p>
                  </div>
                </div>
              </section>
            </main>
          </div>

          {/* envelope front: pocket + flap */}
          <div className="envelope pointer-events-none absolute inset-0" style={{ opacity: v("env"), transform: `translateY(calc(${v("grow")} * 18%))` }}>
            <div className="absolute inset-0 grain overflow-hidden" style={{ clipPath: "polygon(0 0, 50% 46%, 100% 0, 100% 100%, 0 100%)" }}>
              <PaperFace tone="front" />
            </div>
            <div className="absolute inset-0" style={{ perspective: "1600px" }}>
              <div className="absolute inset-x-0 top-0 h-[50%] origin-top" style={{ transform: `rotateX(calc(${v("flap")} * 178deg))`, transformStyle: "preserve-3d" }}>
                <div className="absolute inset-0 grain overflow-hidden" style={{ clipPath: "polygon(0 0, 100% 0, 50% 92%)", backfaceVisibility: "hidden", filter: "drop-shadow(0 14px 18px rgba(40,25,60,.35))" }}>
                  <PaperFace tone="flap" />
                </div>
                <div className="absolute inset-0 overflow-hidden" style={{ clipPath: "polygon(0 0, 100% 0, 50% 92%)", transform: "rotateX(180deg)", backfaceVisibility: "hidden" }}>
                  <img src={silk.url} alt="" className="h-full w-full object-cover" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(20,8,45,.0), rgba(20,8,45,.55))" }} />
                </div>
                <Seal className="absolute left-1/2 top-[92%] h-[clamp(96px,15vmin,170px)] w-[clamp(96px,15vmin,170px)] -translate-x-1/2 -translate-y-1/2" />
              </div>
            </div>
            <div className="absolute inset-0"><Glitter density={1} /></div>
            {/* 1. Arrival copy, real HTML */}
            <section aria-label="Save the date" className="absolute inset-x-0 bottom-0 top-[50%] flex flex-col items-center justify-center gap-[2.5svh] px-5 pb-[3svh] pt-[7svh] text-center"
              style={{ opacity: v("arrive"), transform: `translateY(calc((1 - ${v("arrive")}) * 30px))` }}>
              <ArrivalCopy />
            </section>
            <p className="label label-rule absolute left-10 top-9 hidden sm:inline-flex" style={{ opacity: v("arrive") }} aria-hidden="true">Save the Date</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArrivalCopy() {
  return (
    <>
      <h1 className="flex flex-col items-center">
        <span className="sr-only">Save the Date. Glitter &amp; Goals Vision Board Soirée</span>
        <Lockup />
        <span aria-hidden="true" className="mt-4 font-label text-[0.68rem] tracking-[0.5em] text-(--ink-soft) sm:text-xs">VISION BOARD SOIRÉE</span>
      </h1>
      <div className="flex flex-col items-center gap-3">
        <p className="didone text-[1.35rem] tracking-[0.02em] sm:text-[1.7rem]">Sunday, <span className="accent">January 17</span>, 2027</p>
        <p className="label"><span className="h-px w-8" style={{ background: "var(--gold)" }} />Lynn's Angel Foundation<span className="h-px w-8" style={{ background: "var(--gold)" }} /></p>
      </div>
    </>
  );
}

function PaperFace({ tone }: { tone: "front" | "flap" }) {
  const light = tone === "flap"
    ? "linear-gradient(185deg, oklch(0.99 0.005 85) 0%, oklch(0.95 0.017 80) 70%, oklch(0.9 0.026 75) 100%)"
    : "radial-gradient(130% 100% at 18% 8%, oklch(0.99 0.006 85) 0%, oklch(0.955 0.016 80) 50%, oklch(0.88 0.03 72) 100%)";
  return (
    <>
      <div className="absolute inset-0" style={{ background: light }} />
      <img src={paper.url} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-multiply" fetchPriority="high" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(115deg, transparent 35%, rgba(255,250,240,.45) 50%, transparent 65%)", mixBlendMode: "soft-light" }} />
    </>
  );
}
