const mono = "var(--font-mono)";

// GEN-1 standing on PAD-A while the current drawing wants PAD-B.
export function PadDrawing() {
  return (
    <svg viewBox="0 0 560 400" aria-hidden="true" className="absolute inset-x-0 bottom-0 w-full">
      <g stroke="rgba(255,255,255,0.06)">
        {[260, 320, 380, 440].map((y) => (
          <path key={y} d={`M-40 ${y} L280 ${y - 185} L600 ${y}`} fill="none" />
        ))}
        {[40, 120, 200].map((x) => (
          <path
            key={x}
            d={`M${x} ${214 - (x - 40) * 0.575} L${x + 320} ${400 - (x - 40) * 0.575}`}
          />
        ))}
        {[360, 440].map((x) => (
          <path
            key={x}
            d={`M${x} ${122 + (x - 360) * 0.575} L${x - 320} ${308 + (x - 360) * 0.575}`}
          />
        ))}
      </g>
      <polygon
        points="150,250 230,204 310,250 230,296"
        fill="none"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />
      <text
        x="230"
        y="322"
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontFamily={mono}
        fontSize="12"
      >
        PAD-A, observed
      </text>
      <polygon
        points="330,250 410,204 490,250 410,296"
        fill="rgba(62,207,142,0.1)"
        stroke="var(--color-primary)"
        strokeWidth="1.6"
      />
      <text
        x="410"
        y="322"
        textAnchor="middle"
        fill="var(--color-primary)"
        fontFamily={mono}
        fontSize="12"
      >
        PAD-B, E-201 rev C
      </text>
      <g stroke="rgba(255,255,255,0.75)" strokeWidth="1.4">
        <polygon points="185,224 230,198 275,224 230,250" fill="#0a0a0a" />
        <polygon points="185,224 230,250 230,300 185,274" fill="#0e0e0e" />
        <polygon points="275,224 230,250 230,300 275,274" fill="#141414" />
      </g>
      <g stroke="rgba(255,255,255,0.4)">
        <path d="M193 240 L222 256 M193 250 L222 266 M193 260 L222 276 M240 262 L266 247" />
      </g>
      <path
        d="M275 236 C 320 200, 360 200, 400 228"
        fill="none"
        stroke="var(--color-flag)"
        strokeWidth="1.6"
        strokeDasharray="5 5"
      />
      <path
        d="M394 220 L402 229 L391 233"
        fill="none"
        stroke="var(--color-flag)"
        strokeWidth="1.6"
      />
      <rect
        x="300"
        y="140"
        width="214"
        height="40"
        rx="10"
        fill="#0a0a0a"
        stroke="rgba(245,180,85,0.5)"
      />
      <text x="316" y="165" fill="var(--color-flag)" fontFamily={mono} fontSize="12">
        flagged
      </text>
      <text x="380" y="165" fill="#fff" fontSize="13">
        GEN-1, wrong pad
      </text>
    </svg>
  );
}

const bars = [10, 20, 30, 14, 40, 26, 50, 38, 54, 30, 18, 34, 10, 26, 14, 22, 10, 18];

export function Waveform() {
  return (
    <svg viewBox="0 0 280 110" aria-hidden="true" className="absolute inset-x-0 bottom-0 w-full">
      {bars.map((h, i) => (
        <path
          key={i}
          d={`M${20 + i * 14} ${65 + h / 2} v-${h}`}
          stroke={i >= 6 && i <= 9 ? "var(--color-primary)" : "rgba(255,255,255,0.18)"}
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
      <text x="104" y="104" fill="var(--color-primary)" fontFamily={mono} fontSize="10">
        UPS-3 battery cabinet
      </text>
    </svg>
  );
}

export function RetakeDrawing() {
  return (
    <svg viewBox="0 0 280 150" aria-hidden="true" className="absolute inset-x-0 -bottom-2.5 w-full">
      <rect
        x="80"
        y="20"
        width="120"
        height="150"
        rx="18"
        fill="none"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1.4"
      />
      <path
        d="M104 48 h-10 v12 M176 48 h10 v12 M104 122 h-10 v-12 M176 122 h10 v-12"
        fill="none"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      <rect
        x="108"
        y="62"
        width="64"
        height="44"
        rx="4"
        fill="none"
        stroke="rgba(255,255,255,0.5)"
      />
      <path
        d="M112 98 L168 66"
        stroke="#fff"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.18"
      />
      <text
        x="140"
        y="140"
        textAnchor="middle"
        fill="rgba(255,255,255,0.5)"
        fontFamily={mono}
        fontSize="10"
      >
        straight on, full plate
      </text>
    </svg>
  );
}
