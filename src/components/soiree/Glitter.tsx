import { useEffect, useRef } from "react";

type Fleck = { x: number; y: number; z: number; r: number; facet: number; tilt: number; hue: 0 | 1 | 2; phase: number };

/**
 * Faceted glitter. Each fleck reflects only when the light angle meets its own facet
 * angle, plus a periodic shimmer band. Light follows cursor / device tilt / slow drift.
 */
export function Glitter({ density = 1, cx = 0.5, cy = 0.42, className = "" }: { density?: number; cx?: number; cy?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4;
    const dprCap = mobile ? 1.5 : 2;
    let w = 0, h = 0, dpr = 1;
    let flecks: Fleck[] = [];
    let light = { x: 0.5, y: 0.3 }, target = { x: 0.5, y: 0.3 };
    let lastInput = -1e9, raf = 0, running = true;

    // deterministic RNG so the composition is stable
    let seed = 1337;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed = 1337;
      const base = mobile ? 70 : 170;
      const n = Math.round(base * density * (lowPower ? 0.6 : 1));
      flecks = Array.from({ length: n }, () => {
        // concentrate near seal (center) and headline band, thin elsewhere
        const cluster = rnd() < 0.72;
        const gx = () => (rnd() + rnd() + rnd()) / 3;
        const x = cluster ? cx + (gx() - 0.5) * 0.9 : rnd();
        const y = cluster ? cy + (gx() - 0.5) * 0.8 : rnd();
        const hr = rnd();
        return { x, y, z: rnd(), r: 0.35 + rnd() * 0.9, facet: rnd() * Math.PI * 2, tilt: 0.5 + rnd() * 0.5,
          hue: hr < 0.78 ? 0 : hr < 0.9 ? 1 : 2, phase: rnd() * 10 } as Fleck;
      });
    };

    const onMove = (e: PointerEvent) => { target = { x: e.clientX / w, y: e.clientY / h }; lastInput = performance.now(); };
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      target = { x: 0.5 + e.gamma / 60, y: 0.5 + (e.beta - 45) / 60 }; lastInput = performance.now();
    };
    const onVis = () => { running = !document.hidden; if (running) raf = requestAnimationFrame(tick); };

    const colors = [ [176, 140, 78], [124, 92, 190], [210, 190, 150] ] as const;

    function tick(t: number) {
      if (!running || !ctx) return;
      if (t - lastInput > 2500) {
        target = { x: 0.5 + Math.sin(t / 5200) * 0.35, y: 0.35 + Math.cos(t / 7100) * 0.2 };
      }
      light.x += (target.x - light.x) * 0.06; light.y += (target.y - light.y) * 0.06;
      ctx.clearRect(0, 0, w, h);
      const sweep = ((t / 6500) % 1) * 1.8 - 0.4; // diagonal band every ~6.5s
      const scroll = window.scrollY;
      for (const f of flecks) {
        const px = f.x * w + (light.x - 0.5) * 18 * f.z;
        const py = f.y * h + (light.y - 0.5) * 12 * f.z - scroll * 0.04 * f.z;
        const ang = Math.atan2(light.y * h - py, light.x * w - px);
        const align = Math.cos(ang * 2 - f.facet * 2 + Math.sin(t / 2400 + f.phase) * 0.3);
        let glint = Math.pow(Math.max(0, align), 60 * f.tilt);
        const band = (f.x + f.y * 0.6) - sweep;
        glint += Math.exp(-(band * band) / 0.0025) * 0.85 * Math.pow(Math.max(0, Math.cos(f.facet)), 6);
        const base = 0.1 + f.z * 0.14;
        const a = Math.min(1, base + glint);
        const c = colors[f.hue];
        const r = f.r * (0.6 + f.z * 0.8);
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${a})`;
        ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
        if (glint > 0.5) {
          const s = r * (3 + glint * 5);
          ctx.strokeStyle = `rgba(214,182,118,${(glint - 0.5) * 1.3})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath(); ctx.moveTo(px - s, py); ctx.lineTo(px + s, py); ctx.moveTo(px, py - s); ctx.lineTo(px, py + s); ctx.stroke();
        }
      }
      raf = requestAnimationFrame(tick);
    }

    build();
    const ro = new ResizeObserver(build); ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("deviceorientation", onTilt, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(tick);
    return () => {
      running = false; cancelAnimationFrame(raf); ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onTilt);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [density, cx, cy]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
