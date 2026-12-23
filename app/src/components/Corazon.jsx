export default function Corazon({ size = 16, className = "", relleno = "currentColor", trazo }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M16 28.5S4 21 4 12.6C4 8.9 6.9 6 10.5 6c2.3 0 4.3 1.2 5.5 3 1.2-1.8 3.2-3 5.5-3C25.1 6 28 8.9 28 12.6 28 21 16 28.5 16 28.5z"
        fill={relleno}
        stroke={trazo || "none"}
        strokeWidth={trazo ? 1.4 : 0}
        strokeLinejoin="round"
      />
    </svg>
  );
}
