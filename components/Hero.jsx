export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-hero-gradient px-6 pt-16 pb-20 md:pt-24 md:pb-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        {/* Text content */}
        <div className="text-center md:text-left">
          <span className="inline-block rounded-full border border-primary/20 bg-white px-4 py-1.5 font-body text-xs font-medium tracking-wide text-primary shadow-card">
            All your operations, one view
          </span>

          <h1 className="mt-6 font-heading text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Your business,
            <span className="bg-brand-gradient bg-clip-text text-transparent">
              {" "}
              fully connected.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-md font-body text-base leading-relaxed text-muted md:mx-0">
            Waseel 360 links your sales, service, and support in a single
            dashboard — so nothing falls through the cracks and every team
            sees the full picture.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#features"
              className="w-full rounded-full bg-primary px-7 py-3.5 text-center font-body text-sm font-semibold text-white shadow-soft transition-transform hover:scale-105 hover:bg-primary-dark sm:w-auto"
            >
              Explore Features
            </a>
            <a
              href="#about"
              className="w-full rounded-full border border-slate-300 bg-white px-7 py-3.5 text-center font-body text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary sm:w-auto"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Signature visual: the "360" connection orbit */}
        <div className="relative mx-auto flex h-[320px] w-[320px] items-center justify-center sm:h-[380px] sm:w-[380px]">
          <OrbitGraphic />
        </div>
      </div>
    </section>
  );
}

function OrbitGraphic() {
  const nodes = [
    { angle: 0, label: "Sales" },
    { angle: 72, label: "Service" },
    { angle: 144, label: "Support" },
    { angle: 216, label: "Insights" },
    { angle: 288, label: "Team" },
  ];
  const radius = 150;
  const center = 190;

  return (
    <svg
      viewBox="0 0 380 380"
      className="h-full w-full drop-shadow-xl"
      role="img"
      aria-label="Diagram showing Waseel 360 connecting sales, service, support, insights, and team around a central hub"
    >
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke="#C7D2FE"
        strokeWidth="1.5"
        strokeDasharray="4 8"
      />
      <circle cx={center} cy={center} r="54" fill="url(#centerGradient)" />
      <text
        x={center}
        y={center + 6}
        textAnchor="middle"
        className="font-heading"
        fontSize="20"
        fontWeight="700"
        fill="#FFFFFF"
      >
        360
      </text>

      {nodes.map((node) => {
        const rad = (node.angle * Math.PI) / 180;
        const x = center + radius * Math.cos(rad);
        const y = center + radius * Math.sin(rad);
        return (
          <g key={node.label}>
            <line
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="#A5B4FC"
              strokeWidth="1.5"
            />
            <circle cx={x} cy={y} r="26" fill="#FFFFFF" stroke="#0EA5A4" strokeWidth="2" />
            <text
              x={x}
              y={y + 4}
              textAnchor="middle"
              className="font-body"
              fontSize="9.5"
              fontWeight="500"
              fill="#0F172A"
            >
              {node.label}
            </text>
          </g>
        );
      })}

      <defs>
        <linearGradient id="centerGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4338CA" />
          <stop offset="100%" stopColor="#0EA5A4" />
        </linearGradient>
      </defs>
    </svg>
  );
}
