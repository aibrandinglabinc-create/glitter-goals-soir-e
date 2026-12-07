/**
 * GG monogram traced from the client's gg-mark-black.png and rendered in gold foil.
 * every consumer only uses <Monogram />.
 */
import { useId } from "react";

export function Monogram({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 1815.993183 1095.547644" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`f${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6e5426" />
          <stop offset=".32" stopColor="#c9a86c" />
          <stop offset=".5" stopColor="#fbf0d4" />
          <stop offset=".62" stopColor="#c9a86c" />
          <stop offset="1" stopColor="#5a431c" />
        </linearGradient>
      </defs>
      <g transform="translate(-292.278927,1348.065341) scale(0.100000,-0.100000)" fill={`url(#f${id})`}>
        <path d="M7946 13465 c-1857 -170 -3459 -1211 -4349 -2825 -784 -1422 -890 -3147 -288 -4657 507 -1273 1460 -2301 2686 -2899 952 -463 1961 -639 3015 -523 899 98 1798 438 2543 962 l98 69 -180 174 c-168 163 -349 361 -471 514 -28 36 -55 68 -59 73 -4 4 -27 -7 -52 -25 -102 -74 -365 -225 -553 -317 -509 -251 -995 -380 -1636 -436 -111 -10 -516 -7 -665 5 -604 49 -1256 246 -1776 535 -1773 988 -2651 3002 -2164 4965 266 1076 944 2032 1865 2632 755 490 1552 728 2444 729 1275 0 2456 -531 3320 -1494 l79 -88 -39 -33 c-21 -18 -97 -82 -169 -143 l-130 -109 -55 63 c-64 74 -379 387 -384 382 -18 -19 -165 -264 -229 -379 -339 -615 -559 -1307 -638 -2007 l-12 -113 -554 0 -553 0 0 -520 0 -520 553 0 554 0 12 -112 c204 -1831 1365 -3469 3036 -4284 1134 -552 2388 -699 3609 -423 2224 503 3889 2308 4221 4574 36 244 46 415 52 848 l6 437 -2422 0 -2421 0 0 -520 0 -520 1885 0 c1037 0 1885 -2 1885 -4 0 -2 -11 -76 -25 -164 -307 -1964 -1907 -3497 -3875 -3716 -231 -25 -278 -28 -515 -27 -495 2 -873 61 -1360 212 -1137 354 -2155 1249 -2651 2332 -191 416 -326 862 -374 1232 -6 44 -13 92 -16 108 l-6 27 811 0 c446 0 811 -2 811 -4 0 -2 -11 -76 -25 -164 -74 -474 -217 -906 -449 -1359 l-76 -148 47 -70 c142 -207 344 -442 546 -634 113 -106 121 -112 134 -95 8 11 49 78 92 149 393 655 637 1334 746 2080 36 244 46 415 52 848 l6 437 -1346 0 -1347 0 6 48 c137 1150 789 2273 1729 2978 1047 786 2358 1072 3637 793 835 -182 1683 -661 2249 -1270 63 -68 132 -142 154 -166 l40 -43 396 332 396 333 -106 120 c-653 738 -1459 1263 -2426 1578 -729 238 -1555 314 -2350 216 -907 -111 -1775 -456 -2551 -1014 -10 -7 25 -45 143 -160 136 -131 423 -439 423 -455 0 -3 -75 -68 -166 -144 l-167 -140 -36 40 c-20 22 -91 102 -159 177 -757 844 -1877 1447 -3082 1661 -383 68 -998 95 -1374 61z" />
      </g>
    </svg>
  );
}

/** Gold foil wax-style seal carrying the monogram. */
export function Seal({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id={`s${id}`} cx="35%" cy="30%" r="80%">
            <stop offset="0" stopColor="#fff4d6" />
            <stop offset=".22" stopColor="#e2c58e" />
            <stop offset=".55" stopColor="#a8854b" />
            <stop offset=".85" stopColor="#6e5426" />
            <stop offset="1" stopColor="#3f2e12" />
          </radialGradient>
          <filter id={`c${id}`} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale="9" />
          </filter>
          <filter id={`l${id}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="3" result="n" />
            <feDiffuseLighting in="n" surfaceScale="1.6" lightingColor="#fff3d2" result="d">
              <feDistantLight azimuth="225" elevation="55" />
            </feDiffuseLighting>
            <feComposite in="d" in2="SourceGraphic" operator="in" />
            <feBlend in2="SourceGraphic" mode="multiply" />
          </filter>
        </defs>
        <g filter={`url(#c${id})`}>
          <circle cx="100" cy="100" r="88" fill={`url(#s${id})`} filter={`url(#l${id})`} />
        </g>
        <circle cx="100" cy="100" r="66" fill="none" stroke="#fbeecb" strokeOpacity=".55" strokeWidth=".8" />
        <circle cx="100" cy="100" r="62" fill="none" stroke="#4a3714" strokeOpacity=".5" strokeWidth=".6" />
      </svg>
      <Monogram className="absolute left-[20%] top-[32%] h-[36%] w-[60%] drop-shadow-[0_1px_0_rgba(60,40,10,.7)]" />
    </div>
  );
}
