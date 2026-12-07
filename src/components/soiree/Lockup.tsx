/**
 * "Glitter & Goals" lockup: the client's lettering artwork, with the ampersand recoloured in champagne gold.
 * Decorative only; the h1 carries the real text. Swap the asset to update the artwork.
 */
import lockup from "@/assets/glitter-goals-lockup.webp.asset.json";

export function Lockup({ className = "" }: { className?: string }) {
  return <img src={lockup.url} alt="" aria-hidden="true" width={1900} height={738} decoding="async" className={`lockup block h-auto ${className}`} />;
}
