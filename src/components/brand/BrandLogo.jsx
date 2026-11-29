import { siteConfig } from "../../config/siteConfig";

/**
 * Reusable official website logo component.
 * Uses the official metallic emerald-green PNG (public/webiste-logo.png).
 * Preserves proportions, handles responsive scaling, and supports optional ambient styling.
 */
export default function BrandLogo({
  className = "w-10 h-10",
  alt = `${siteConfig.brand} logo`,
  priority = false,
}) {
  const logoSrc = `${import.meta.env.BASE_URL}webiste-logo.png`;

  return (
    <img
      src={logoSrc}
      alt={alt}
      width={120}
      height={120}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`shrink-0 object-contain select-none ${className}`}
    />
  );
}
