/** Box truck used by the delivery stage. Mirrors the Figma artwork. */
export function DeliveryTruck({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 190" className={className} aria-hidden="true">
      {/* trailer */}
      <rect x="14" y="18" width="256" height="112" rx="6" fill="#f6f7f8" />
      <rect
        x="14"
        y="18"
        width="256"
        height="112"
        rx="6"
        fill="none"
        stroke="#c9ccd2"
        strokeWidth="2"
      />
      <rect x="24" y="28" width="236" height="92" rx="3" fill="#ffffff" />

      {/* brand lock-up printed on the side */}
      <g transform="translate(142 46) scale(0.62)" textAnchor="middle">
        <path
          d="M-52 0c0-4 3-7 8-7l17-2c7-7 17-12 31-14 17-3 36-2 51 2l21 7 18 4c8 2 12 5 12 10"
          fill="none"
          stroke="#d90429"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <text
          y="28"
          fontFamily="var(--font-display), Georgia, serif"
          fontStyle="italic"
          fontSize="26"
          fill="#11151c"
        >
          NEXT
          <tspan fill="#d90429">CAR</tspan>
        </text>
      </g>

      <text
        x="142"
        y="104"
        textAnchor="middle"
        fontFamily="var(--font-sans), sans-serif"
        fontSize="21"
        fontWeight="700"
        letterSpacing="1.2"
        fill="#11151c"
      >
        VEHICLE DELIVERY
      </text>

      {/* cab */}
      <path
        d="M276 46h44c5 0 9 2 12 6l24 32c3 4 5 9 5 14v32H276z"
        fill="#f6f7f8"
        stroke="#c9ccd2"
        strokeWidth="2"
      />
      <path
        d="M286 54h32c4 0 7 2 9 5l17 24h-58z"
        fill="#8e99a8"
        opacity="0.65"
      />
      <rect x="350" y="96" width="11" height="16" rx="3" fill="#e8a33d" />

      {/* chassis */}
      <rect x="14" y="130" width="347" height="14" rx="3" fill="#3a3f47" />
      <rect x="150" y="136" width="70" height="12" rx="3" fill="#d5d8dd" />

      {/* wheels */}
      {[68, 108, 316].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="150" r="24" fill="#22262c" />
          <circle cx={cx} cy="150" r="11" fill="#9aa1ac" />
          <circle cx={cx} cy="150" r="4" fill="#565c66" />
        </g>
      ))}
    </svg>
  );
}
