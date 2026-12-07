import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import silk from "@/assets/silk.webp.asset.json";
import { Seal } from "@/components/soiree/Monogram";
import { Lockup } from "@/components/soiree/Lockup";
import { Glitter } from "@/components/soiree/Glitter";
import { SignupForm } from "@/components/soiree/SignupForm";
import { Envelope } from "@/components/soiree/Envelope";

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
const EX_START = 0.57, EX_END = 0.83;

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
    let cur = -1, raf = 0, mx = 0, my = 0, tx = 0, ty = 0, moved = false;
    const onMove = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; moved = true; tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; };
    const onTilt = (e: DeviceOrientationEvent) => { if (e.gamma == null || e.beta == null) return; moved = true; tx = clamp(e.gamma / 25, -1, 1); ty = clamp((e.beta - 45) / 25, -1, 1); };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("deviceorientation", onTilt, { passive: true });
    const loop = () => {
      const max = tr.offsetHeight - window.innerHeight;
      const target = max > 0 ? clamp(window.scrollY / max) : 0;
      cur = cur < 0 ? target : cur + (target - cur) * 0.1;
      if (Math.abs(target - cur) < 0.0002) cur = target;
      const p = cur;
      el.style.setProperty("--p", p.toFixed(4));
      // idle hint: the flap lifts a few degrees and settles every few seconds until the guest scrolls
      const t0 = performance.now() / 1000;
      const hint = p < 0.004 ? Math.pow(Math.max(0, Math.sin(t0 * 1.15)), 8) * 0.035 : 0;
      const op = ramp(p, 0.015, 0.13);
      el.style.setProperty("--open", Math.max(op * op * (3 - 2 * op), hint).toFixed(4));
      el.style.setProperty("--seal", ramp(p, 0, 0.04).toFixed(4));
      el.style.setProperty("--leave", ramp(p, 0.12, 0.21).toFixed(4));
      mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
      if (!moved) { const t = performance.now() / 1000; tx = Math.sin(t * 0.21) * 0.5; ty = Math.cos(t * 0.17) * 0.4; }
      el.style.setProperty("--mx", mx.toFixed(4)); el.style.setProperty("--my", my.toFixed(4));
      const stages = [win(p, 0.15, 0.2, 0.3, 0.34), win(p, 0.35, 0.39, 0.48, 0.52), win(p, 0.52, 0.56, 0.83, 0.86), ramp(p, 0.87, 0.93)];
      el.querySelectorAll<HTMLElement>("[data-stage]").forEach((n, i) => {
        const v = stages[i] ?? 0;
        n.style.setProperty("--v", v.toFixed(4));
        n.style.pointerEvents = v > 0.5 ? "auto" : "none";
        n.style.visibility = v < 0.001 ? "hidden" : "visible";
      });
      const local = clamp((p - EX_START) / (EX_END - EX_START)) * ITEMS.length;
      const idx = Math.min(ITEMS.length - 1, Math.floor(local));
      el.querySelectorAll<HTMLElement>("[data-item]").forEach((n, i) => {
        const f = local - i;
        const v = i === 0 ? 1 - ramp(f, 0.78, 0.92) : i === ITEMS.length - 1 ? ramp(f, -0.06, 0.08) : win(f, -0.06, 0.08, 0.78, 0.92);
        n.style.setProperty("--v", v.toFixed(4));
        n.style.opacity = v.toFixed(4);
      });
      if (idx !== activeRef.current) { activeRef.current = idx; setActive(idx); }
      raf = requestAnimationFrame(loop);
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(loop); };
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("visibilitychange", onVis); window.removeEventListener("pointermove", onMove); window.removeEventListener("deviceorientation", onTilt); };
  }, [reduced]);

  const jumpToForm = useCallback(() => {
    const focus = () => document.getElementById("firstName")?.focus({ preventScroll: true });
    if (reduced) { document.getElementById("close")?.scrollIntoView(); focus(); return; }
    const tr = track.current;
    if (!tr) return;
    window.scrollTo({ top: tr.offsetHeight - window.innerHeight, behavior: "smooth" });
    window.setTimeout(focus, 1400);
  }, [reduced]);

  return (
    <div ref={root} className={`relative bg-(--pearl) text-(--ink) ${reduced ? "rm" : ""}`}>
      <div ref={track} className="track relative" style={{ height: "500svh" }}>
        <div className="pin sticky top-0 flex h-svh w-full flex-col overflow-hidden">
          {!reduced && <Envelope />}
          {/* masthead */}
          <header className="relative z-30 flex h-14 shrink-0 items-center justify-between border-b border-(--hair) bg-(--pearl) px-5 sm:h-[72px] sm:px-[4.5%]">
            <p className="font-didone min-w-0 text-[0.58rem] leading-relaxed tracking-[0.3em] sm:text-[0.72rem] sm:tracking-[0.38em]">LYNN'S ANGEL FOUNDATION</p>
            <p className="label max-lg:!hidden">Sunday, January 17, 2027</p>
            <a href="#close" onClick={(e) => { e.preventDefault(); jumpToForm(); }} className="gold-btn whitespace-nowrap !px-4 max-sm:!text-[0.58rem] max-sm:!tracking-[0.2em] sm:!px-6">Add Me to the List</a>
          </header>

          <div className="stage-area relative flex-1">
            <div aria-hidden="true" style={{ "--d": 3 } as CSSProperties} className="par grid12 pointer-events-none absolute inset-y-0 left-[4.5%] right-[4.5%] max-sm:left-5 max-sm:right-5" />
            <p aria-hidden="true" className="vtext absolute right-[1.6%] top-8 hidden lg:block">Glitter &amp; Goals · Vision Board Soirée · MMXXVII</p>

            <main>
              {/* 1. Arrival */}
              <section data-stage aria-label="Save the date" className="stage">
                <div className="par absolute inset-0 hidden lg:block" style={{ "--d": 8 } as CSSProperties}><Glitter density={0.9} cx={0.3} cy={0.4} /></div>
                <div className="relative mx-auto grid h-full max-w-[1760px] grid-cols-12 content-center gap-x-6 px-5 sm:px-[4.5%]">
                  <div className="col-span-12 lg:col-span-8">
                    <p className="label label-rule reveal"><span>Save the Date</span></p>
                    <h1 className="mt-[3svh]">
                      <span className="sr-only">Glitter &amp; Goals Vision Board Soirée</span>
                      <span className="par block" style={{ "--d": -5 } as CSSProperties}><span className="reveal"><span><Lockup className="w-[min(88vw,46vw+2rem,64svh)] max-lg:w-[min(88vw,60svh)]" /></span></span></span>
                      <span aria-hidden="true" className="reveal didone ghost-fade mt-[1.4svh]" style={{ fontSize: "clamp(3.3rem, min(8.4vw, 13svh), 8.4rem)" }}><span>Vision Board</span></span>
                      <span aria-hidden="true" className="reveal accent taupe" style={{ fontSize: "clamp(3rem, min(8.4vw, 13svh), 8.4rem)", lineHeight: 0.95 }}><span>Soirée.</span></span>
                    </h1>
                  </div>
                  <div className="drift relative col-span-3 col-start-10 hidden self-center lg:block">
                    <div className="par" style={{ "--d": 22 } as CSSProperties}><Plate className="aspect-[3/4]" /></div>
                  </div>
                  <dl className="col-span-12 mt-[5svh] grid rule-top sm:grid-cols-3">
                    <Cell label="The Date"><dd className="didone text-[1.5rem] sm:text-[1.9rem]">Sunday, January 17, 2027</dd></Cell>
                    <Cell label="Hosted by"><dd className="font-didone text-[0.95rem] uppercase tracking-[0.3em] sm:text-[1.05rem]">Lynn's Angel Foundation</dd></Cell>
                    <Cell label="The Ethos" className="max-sm:hidden"><dd className="font-label text-[0.7rem] tracking-[0.36em]">DREAM | PLAN | CREATE | EXECUTE</dd></Cell>
                  </dl>
                </div>
              </section>

              {/* 2. Promise */}
              <section data-stage aria-labelledby="promise-h" className="stage">
                <div className="relative mx-auto grid h-full max-w-[1500px] grid-cols-12 content-center gap-x-6 px-5 sm:px-[4.5%]">
                  <div className="drift relative col-span-4 col-start-2 hidden lg:block">
                    <div className="par" style={{ "--d": 20 } as CSSProperties}><Plate className="aspect-[4/5]" /></div>
                    <div className="absolute bottom-0 right-0 bg-(--silk-lo) px-6 py-4 text-center text-(--pearl)">
                      <p className="didone text-[2rem]">2027</p>
                    </div>
                  </div>
                  <div className="col-span-12 lg:col-span-5 lg:col-start-7">
                    <p className="label label-rule reveal"><span>The Promise</span></p>
                    <h2 id="promise-h" className="didone mt-5" style={{ fontSize: "clamp(2.4rem, 4.2vw, 4.4rem)", lineHeight: 1.02 }}>
                      <span className="reveal"><span>Clarify your vision.</span></span>
                      <span className="reveal"><span>Frame your <span className="accent taupe">future.</span></span></span>
                    </h2>
                    <p className="drift mt-7 text-[1.15rem] leading-[1.7] text-(--ink-soft) sm:text-[1.3rem]">Glitter &amp; Goals is a luxury vision board experience designed to help you clarify your vision, set bold goals, and frame your future for a powerful 2027.</p>
                    <p className="drift mt-6 border-l border-(--hair) pl-6 text-[1.15rem] italic leading-[1.7] sm:text-[1.3rem]">Take time to get specific about what you want to create in the year ahead. Reflect on what matters most to you, give those priorities a place on your vision board, and identify the first steps you can take to bring them to life.</p>
                  </div>
                </div>
              </section>

              {/* 3. What to Expect */}
              <section data-stage aria-labelledby="expect-h" className="stage">
                <p aria-hidden="true" style={{ "--d": -16, fontSize: "clamp(8rem, 20vw, 22rem)" } as CSSProperties} className="par didone ghost pointer-events-none absolute -bottom-[3%] right-[-1%] select-none whitespace-nowrap max-sm:hidden">Expect</p>
                <div className="relative mx-auto grid h-full max-w-[1500px] grid-cols-12 content-center gap-x-6 px-5 sm:px-[4.5%] max-lg:content-start max-lg:pt-[6svh]">
                  <div className="col-span-12 lg:col-span-5">
                    <p className="label label-rule reveal"><span>What to Expect</span></p>
                    <h2 id="expect-h" className="didone mt-5" style={{ fontSize: "clamp(2.4rem, 4.6vw, 4.8rem)" }}>
                      <span className="reveal"><span>An evening of</span></span>
                      <span className="reveal"><span className="accent taupe">intention.</span></span>
                    </h2>
                    <ol className="mt-[4svh] border-t border-(--hair)" aria-hidden="true">
                      {ITEMS.map((it, i) => (
                        <li key={it.t} className="grid grid-cols-[minmax(0,1fr)_auto] items-center border-b border-(--hair) py-[1.3svh] font-label text-[0.66rem] uppercase tracking-[0.3em] transition-colors duration-700 sm:text-[0.7rem]"
                          style={{ color: i === active ? "var(--ink)" : "color-mix(in oklab, var(--ink) 42%, transparent)" }}>
                          <span className="truncate">{it.t}</span>
                          <span className="h-px transition-all duration-700" style={{ width: i === active ? 44 : 0, background: "var(--gold)" }} />
                        </li>
                      ))}
                    </ol>
                  </div>
                  <ul className="relative col-span-12 mt-[4svh] min-h-[34svh] lg:col-span-6 lg:col-start-7 lg:mt-0 lg:min-h-[460px]">
                    {ITEMS.map((it, i) => (
                      <li key={it.t} data-item className="expect-item absolute inset-0 flex flex-col justify-center" style={{ opacity: i === 0 ? 1 : 0 } as CSSProperties}>
                        <h3 className="didone" style={{ fontSize: "clamp(2.2rem, 5vw, 5.4rem)", lineHeight: 1 }}>
                          <span className="reveal"><span>{it.t.replace(it.a, "")}<span className="accent taupe">{it.a}</span></span></span>
                        </h3>
                        <p className="drift mt-[3svh] max-w-[36ch] text-[1.15rem] leading-[1.7] text-(--ink-soft) sm:text-[1.35rem]">{it.d}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 4. Close: the dark band */}
              <section id="close" data-stage aria-labelledby="close-h" className="stage on-dark flex flex-col overflow-y-auto bg-(--silk-lo) text-(--pearl)"
                style={{ backgroundImage: "radial-gradient(90% 120% at 12% 0%, #5b3e99 0%, #3a1f72 35%, #2c1658 70%, #1e0d40 100%)" }}>
                <div className="par absolute inset-0" style={{ "--d": 10 } as CSSProperties}><Glitter density={0.5} cx={0.25} cy={0.3} /></div>
                <div className="relative mx-auto grid w-full max-w-[1500px] flex-1 grid-cols-12 content-center gap-x-6 gap-y-8 px-5 py-8 sm:px-[4.5%]">
                  <div className="col-span-12 lg:col-span-6">
                    <p className="label label-rule reveal !text-(--gold-hi)"><span>Save the Date</span></p>
                    <h2 id="close-h" className="didone mt-5" style={{ fontSize: "clamp(2.1rem, 4.4vw, 4.6rem)", lineHeight: 1.04 }}>
                      <span className="reveal"><span>A Sophisticated Vision Board Experience with Purpose, <span className="accent text-(--gold-hi)">Beauty</span> &amp; Impact.</span></span>
                    </h2>
                  </div>
                  <div className="drift col-span-12 self-end lg:col-span-5 lg:col-start-8"><SignupForm /></div>
                </div>
                <div className="relative border-t border-[color-mix(in_oklab,var(--pearl)_18%,transparent)] px-5 py-5 sm:px-[4.5%]">
                  <div className="mx-auto flex max-w-[1500px] flex-col gap-2 sm:flex-row sm:justify-between">
                    <p className="font-label text-[0.68rem] tracking-[0.4em]">LYNN'S ANGEL FOUNDATION</p>
                    <p className="font-label text-[0.68rem] tracking-[0.4em] text-(--gold-hi)">TICKET SALES COMING SOON</p>
                  </div>
                </div>
              </section>
            </main>
          </div>

          {/* scroll-linked band */}
          <div aria-hidden="true" className="relative z-20 h-10 shrink-0 overflow-hidden bg-(--ink) sm:h-11">
            <div className="marquee-track flex h-full items-center whitespace-nowrap" style={{ transform: "translateX(calc(var(--p, 0) * -40%))" }}>
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i} className="flex items-center gap-10 pr-10 font-label text-[0.62rem] tracking-[0.5em] text-(--pearl)">
                  DREAM | PLAN | CREATE | EXECUTE<span className="h-1 w-1 rotate-45" style={{ background: "var(--gold)" }} />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Plate({ className = "" }: { className?: string }) {
  return (
    <div className={`plate relative overflow-hidden bg-(--silk-lo) ${className}`}>
      <img src={silk.url} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover" style={{ transform: "translate3d(calc(var(--mx, 0) * -14px), calc(var(--my, 0) * -14px + var(--p, 0) * -6%), 0) scale(1.15)" }} decoding="async" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(200deg, rgba(255,255,255,.08), transparent 40%, rgba(20,8,45,.55))" }} />
      <Seal className="absolute left-1/2 top-1/2 h-[42%] w-auto aspect-square -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

function Cell({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`drift border-(--hair) py-[2.2svh] sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0 max-sm:border-b ${className}`}>
      <dt className="label mb-2 !text-[0.6rem]">{label}</dt>
      {children}
    </div>
  );
}
