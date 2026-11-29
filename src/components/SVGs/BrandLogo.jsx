/**
 * Custom geometric developer monogram for arsh.dev
 * Inspired by code syntax (forward-slash '/' and closing brackets) forming an architectural letter 'A'.
 * Scales dynamically using currentColor and semantic theme accents.
 */
export default function BrandLogo({ className = "w-8 h-8" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        width="32"
        height="32"
        rx="8"
        className="fill-(--surface-secondary) stroke-(--border)"
        strokeWidth="1.5"
      />
      {/* Left upward chevron arm of the 'A' */}
      <path
        d="M8.5 23.5L16 6.5"
        stroke="currentColor"
        strokeWidth="2.75"
        strokeLinecap="round"
      />
      {/* Right downward syntax arm with slash angle */}
      <path
        d="M16 6.5L23.5 23.5"
        className="stroke-(--accent)"
        strokeWidth="2.75"
        strokeLinecap="round"
      />
      {/* Central code bracket crossbar */}
      <path
        d="M11 17.5H21"
        className="stroke-(--accent)"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      {/* Subtle terminal dot node at apex */}
      <circle cx="16" cy="6.5" r="1.5" className="fill-(--accent)" />
    </svg>
  );
}
