import paper from "@/assets/lettra-paper.webp.asset.json";
import silk from "@/assets/silk.webp.asset.json";
import { Seal } from "./Monogram";
import { Lockup } from "./Lockup";

/**
 * Full-bleed white cotton envelope. Driven by CSS vars set on an ancestor:
 * --open (0 closed, 1 flap fully open), --leave (0 in place, 1 gone), --mx/--my (light/parallax -1..1).
 * Decorative only: the real headline lives in the page's h1.
 */
const FLAP = "polygon(0 0, 100% 0, 50% 50%)";

export function Envelope() {
  return (
    <div aria-hidden="true" className="envelope pointer-events-none absolute inset-0 z-40 overflow-hidden" style={{ perspective: "1600px" }}>
      <div className="env-body absolute inset-0">
        {/* back panel and interior, seen once the flap lifts */}
        <div className="absolute inset-0 bg-[#f6f2ea]">
          <img src={silk.url} alt="" className="par absolute inset-[-4%] h-[108%] w-[108%] object-cover" style={{ clipPath: FLAP, "--d": 10 } as React.CSSProperties} />
          <div className="absolute inset-0" style={{ clipPath: FLAP, background: "linear-gradient(180deg, rgba(20,8,45,.55), rgba(20,8,45,.1) 70%)" }} />
        </div>
        {/* front pocket: side and bottom folds of paper */}
        <Paper clip="polygon(0 0, 50% 47%, 100% 0, 100% 100%, 0 100%)" shade="linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(60,40,20,.04))" />
        <Paper clip="polygon(0 100%, 50% 44%, 100% 100%)" shade="linear-gradient(0deg, rgba(255,255,255,.35), rgba(255,255,255,0) 60%)" edge />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 100 L50 44 L100 100" fill="none" stroke="rgba(90,70,50,.18)" strokeWidth=".08" vectorEffect="non-scaling-stroke" />
          <path d="M0 0 L50 47 L100 0" fill="none" stroke="rgba(90,70,50,.12)" strokeWidth=".08" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* front lettering, sits below the flap point */}
        <div className="par absolute inset-x-0 top-[63%] max-sm:top-[67%] flex flex-col items-center text-center text-(--ink) max-sm:top-[59%]" style={{ "--d": -6 } as React.CSSProperties}>
                    <Lockup className="w-[min(36vw,50svh)] max-sm:w-[78vw]" />
          <p className="mt-[2.6svh] font-label text-[0.62rem] tracking-[0.42em] sm:text-[0.7rem]">SUNDAY, JANUARY 17, 2027</p>
          <p className="mt-2 font-italic text-[1.05rem] italic text-(--ink-soft) sm:text-[1.2rem]">Lynn's Angel Foundation</p>
        </div>
      </div>

      {/* flap */}
      <div className="env-flap absolute inset-0" style={{ transformOrigin: "50% 0", transformStyle: "preserve-3d" }}>
        <div className="absolute inset-0" style={{ backfaceVisibility: "hidden", filter: "drop-shadow(0 14px 18px rgba(60,40,20,.16)) drop-shadow(0 2px 3px rgba(60,40,20,.12))" }}>
          <div className="absolute inset-0" style={{ clipPath: FLAP }}>
            <img src={paper.url} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="env-light absolute inset-0" />
          </div>
          <p className="label absolute inset-x-0 top-[14%] justify-center !text-[0.62rem] !tracking-[0.6em] max-sm:top-[18%]">Save the Date</p>
        </div>
        <div className="absolute inset-0" style={{ backfaceVisibility: "hidden", transform: "rotateX(180deg)" }}>
          <div className="absolute inset-0" style={{ clipPath: "polygon(0 100%, 100% 100%, 50% 50%)" }}>
            <img src={silk.url} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(255,255,255,.12), rgba(20,8,45,.5))" }} />
          </div>
        </div>
      </div>

      {/* seal at the flap point */}
      <div className="env-seal absolute left-1/2 top-[50%] w-[clamp(104px,11vw,160px)]">
        <div className="par" style={{ "--d": 14 } as React.CSSProperties}>
          <Seal className="relative aspect-square w-full" />
        </div>
      </div>
    </div>
  );
}

function Paper({ clip, shade, edge = false }: { clip: string; shade: string; edge?: boolean }) {
  return (
    <div className="absolute inset-0" style={edge ? { filter: "drop-shadow(0 -6px 10px rgba(60,40,20,.08))" } : undefined}>
      <div className="absolute inset-0" style={{ clipPath: clip }}>
        <img src={paper.url} alt="" className="paper-img absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: shade }} />
        <div className="env-light absolute inset-0" />
      </div>
    </div>
  );
}
