const features = [
  {
    title: "Unified Dashboard",
    description:
      "See sales, service, and support activity in one screen — no more switching between tools to get the full picture.",
    icon: (
      <path
        d="M4 5a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v10a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h6a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Smart Automation",
    description:
      "Let routine follow-ups and status updates run themselves, so your team can focus on the work that needs a human touch.",
    icon: (
      <path
        d="M13 3L4 14h6l-1 7 9-11h-6l1-7z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    ),
  },
  {
    title: "Real-Time Insights",
    description:
      "Track performance as it happens with live reports that highlight what's working and what needs attention.",
    icon: (
      <path
        d="M4 19V9m6 10V5m6 14v-7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    ),
  },
  {
    title: "Secure Access",
    description:
      "Role-based permissions keep sensitive data in the right hands, with every team member seeing only what they need.",
    icon: (
      <path
        d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="font-heading text-3xl font-semibold text-ink sm:text-4xl">
          Everything you need, connected
        </h2>
        <p className="mt-4 font-body text-base leading-relaxed text-muted">
          Waseel 360 brings the tools your team already relies on into one
          clean, connected workspace.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="group rounded-2xl border border-slate-200/70 bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-white transition-transform duration-300 group-hover:scale-110">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                {feature.icon}
              </svg>
            </div>
            <h3 className="mt-5 font-heading text-lg font-semibold text-ink">
              {feature.title}
            </h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-muted">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
