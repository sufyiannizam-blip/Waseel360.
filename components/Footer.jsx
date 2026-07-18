export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-ink px-6 py-14 text-slate-300">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="text-center md:text-left">
            <a href="#top" className="inline-flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient font-heading text-sm font-bold text-white">
                W
              </span>
              <span className="font-heading text-lg font-semibold text-white">
                Waseel <span className="text-accent-light">360</span>
              </span>
            </a>
            <p className="mt-3 max-w-xs font-body text-sm leading-relaxed text-slate-400">
              One connected view for sales, service, and support.
            </p>
          </div>

          <div className="flex gap-10 text-center md:text-left">
            <div>
              <h4 className="font-heading text-sm font-semibold text-white">
                Menu
              </h4>
              <ul className="mt-3 space-y-2 font-body text-sm text-slate-400">
                <li>
                  <a href="#features" className="transition-colors hover:text-accent-light">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors hover:text-accent-light">
                    About
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-sm font-semibold text-white">
                Contact
              </h4>
              <ul className="mt-3 space-y-2 font-body text-sm text-slate-400">
                <li>hello@waseel360.com</li>
                <li>+92 300 0000000</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center font-body text-xs text-slate-500">
          © {year} Waseel 360. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
