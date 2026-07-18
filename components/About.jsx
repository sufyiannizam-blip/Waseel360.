import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="bg-white px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div className="relative order-2 aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-soft md:order-1">
          <Image
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
            alt="Team collaborating around a laptop while reviewing connected business data"
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>

        <div className="order-1 md:order-2">
          <span className="font-body text-sm font-semibold uppercase tracking-wide text-accent-dark">
            About Waseel 360
          </span>
          <h2 className="mt-3 font-heading text-3xl font-semibold text-ink sm:text-4xl">
            Built to be the bridge between your teams
          </h2>
          <p className="mt-5 font-body text-base leading-relaxed text-muted">
            "Waseel" means connector — and that's exactly what this platform
            does. Instead of juggling separate tools for sales, service, and
            support, Waseel 360 brings them together so every team works from
            the same up-to-date information.
          </p>
          <p className="mt-4 font-body text-base leading-relaxed text-muted">
            Whether you're a small team just getting organized or a growing
            business ready to scale, Waseel 360 is designed to stay simple,
            clear, and easy to adopt from day one.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
            <div>
              <p className="font-heading text-2xl font-semibold text-primary">360°</p>
              <p className="mt-1 font-body text-xs text-muted">Full visibility</p>
            </div>
            <div>
              <p className="font-heading text-2xl font-semibold text-primary">1</p>
              <p className="mt-1 font-body text-xs text-muted">Connected view</p>
            </div>
            <div>
              <p className="font-heading text-2xl font-semibold text-primary">0</p>
              <p className="mt-1 font-body text-xs text-muted">Data silos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
