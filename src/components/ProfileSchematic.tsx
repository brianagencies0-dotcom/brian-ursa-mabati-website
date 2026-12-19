import type { ProfileIllustration } from '../data/products';

interface ProfileSchematicProps {
  illustration: ProfileIllustration;
  accentHex: string;
  compact?: boolean;
}

export function ProfileSchematic({
  illustration,
  accentHex,
  compact = false,
}: ProfileSchematicProps) {
  const heightClass = compact ? 'h-20' : 'h-40';

  return (
    <div
      className={`relative w-full ${heightClass} flex items-center justify-center px-6 select-none overflow-hidden`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 120"
        fill="none"
        className="w-full h-full max-w-[300px] drop-shadow-sm transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      >
        {/* Soft architectural sheet plane backdrop */}
        <defs>
          <linearGradient id={`grad-${illustration}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={accentHex} stopOpacity="0.24" />
            <stop offset="100%" stopColor={accentHex} stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {illustration === 'box-profile' && (
          <g>
            <path
              d="M24 88 L46 44 L78 44 L96 88 L138 88 L156 44 L188 44 L206 88 L248 88 L266 44 L298 44 L318 88 L338 88"
              fill={`url(#grad-${illustration})`}
              stroke={accentHex}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M24 72 L46 28 L78 28 L96 72 L138 72 L156 28 L188 28 L206 72 L248 72 L266 28 L298 28 L318 72 L338 72"
              stroke={accentHex}
              strokeWidth="2"
              strokeOpacity="0.45"
              strokeLinejoin="round"
            />
            <line x1="24" y1="98" x2="338" y2="98" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
          </g>
        )}

        {illustration === 'eurotile' && (
          <g>
            <path
              d="M22 86 Q56 28 90 86 Q124 28 158 86 Q192 28 226 86 Q260 28 294 86 Q318 46 338 86"
              fill={`url(#grad-${illustration})`}
              stroke={accentHex}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M22 68 Q56 14 90 68 Q124 14 158 68 Q192 14 226 68 Q260 14 294 68"
              stroke={accentHex}
              strokeWidth="2"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <line x1="22" y1="98" x2="338" y2="98" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
          </g>
        )}

        {illustration === 'roman-tile' && (
          <g>
            <path
              d="M20 80 C44 36, 76 36, 100 80 C124 36, 156 36, 180 80 C204 36, 236 36, 260 80 C284 36, 316 36, 340 80"
              fill={`url(#grad-${illustration})`}
              stroke={accentHex}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M20 90 C44 46, 76 46, 100 90 C124 46, 156 46, 180 90 C204 46, 236 46, 260 90 C284 46, 316 46, 340 90"
              stroke={accentHex}
              strokeWidth="1.75"
              strokeOpacity="0.4"
              strokeLinecap="round"
            />
          </g>
        )}

        {illustration === 'versatile' && (
          <g>
            {/* Isometric layered rectangular tile sheet silhouette */}
            {[0, 1, 2].map((row) => {
              const y = 26 + row * 24;
              return (
                <g key={row}>
                  <path
                    d={`M${40 + row * 6} ${y} L${316 + row * 4} ${y} L${324 + row * 4} ${y + 18} L${48 + row * 6} ${y + 18} Z`}
                    fill={`url(#grad-${illustration})`}
                    stroke={accentHex}
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  {[0, 1, 2, 3, 4].map((col) => (
                    <line
                      key={col}
                      x1={92 + col * 48 + row * 5}
                      y1={y}
                      x2={98 + col * 48 + row * 5}
                      y2={y + 18}
                      stroke={accentHex}
                      strokeOpacity="0.55"
                      strokeWidth="1.75"
                    />
                  ))}
                </g>
              );
            })}
            <line x1="28" y1="102" x2="334" y2="102" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
          </g>
        )}

        {illustration === 'corrugated' && (
          <g>
            <path
              d="M22 66 Q38 40 54 66 T86 66 T118 66 T150 66 T182 66 T214 66 T246 66 T278 66 T310 66 T340 66"
              fill="none"
              stroke={accentHex}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M22 80 Q38 54 54 80 T86 80 T118 80 T150 80 T182 80 T214 80 T246 80 T278 80 T310 80 T340 80"
              fill={`url(#grad-${illustration})`}
              stroke={accentHex}
              strokeWidth="2"
              strokeOpacity="0.5"
              strokeLinecap="round"
            />
            <path
              d="M22 52 Q38 26 54 52 T86 52 T118 52 T150 52 T182 52 T214 52 T246 52 T278 52 T310 52 T340 52"
              fill="none"
              stroke={accentHex}
              strokeWidth="1.5"
              strokeOpacity="0.32"
              strokeLinecap="round"
            />
          </g>
        )}

        {illustration === 'decra' && (
          <g>
            {/* Granular modular stone-coated tile courses */}
            {[0, 1, 2].map((row) => {
              const y = 26 + row * 24;
              return (
                <g key={row}>
                  {[0, 1, 2, 3, 4].map((col) => {
                    const offset = row % 2 === 1 ? 22 : 0;
                    const x = 44 + col * 52 + offset;
                    if (x > 290) return null;
                    return (
                      <rect
                        key={col}
                        x={x}
                        y={y}
                        width="46"
                        height="18"
                        rx="3"
                        fill={`url(#grad-${illustration})`}
                        stroke={accentHex}
                        strokeWidth="2.2"
                      />
                    );
                  })}
                </g>
              );
            })}
            {/* Fine mineral granule stipple dots */}
            {[60, 110, 165, 220, 275, 86, 140, 194, 248].map((cx, i) => (
              <circle
                key={cx}
                cx={cx}
                cy={35 + (i % 3) * 24}
                r="1.3"
                fill={accentHex}
                fillOpacity="0.6"
              />
            ))}
          </g>
        )}

        {illustration === 'accessories' && (
          <g>
            {/* Ridge cap profile */}
            <path
              d="M46 74 L112 34 L178 74"
              fill={`url(#grad-${illustration})`}
              stroke={accentHex}
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d="M36 74 L46 74 M178 74 L188 74"
              stroke={accentHex}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Valley gutter profile */}
            <path
              d="M204 42 L254 84 L304 42"
              fill={`url(#grad-${illustration})`}
              stroke={accentHex}
              strokeWidth="3.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d="M196 42 L204 42 M304 42 L312 42"
              stroke={accentHex}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <text
              x="112"
              y="98"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.55"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              RIDGE CAP
            </text>
            <text
              x="254"
              y="98"
              textAnchor="middle"
              fill="currentColor"
              fillOpacity="0.55"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              VALLEY
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
