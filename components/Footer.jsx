

export default function Footer() {
  return (
    <>
      <footer id="footer" className="bg-ink px-6 py-14 text-slate-300">
  <div className="mx-auto max-w-6xl">
    
    {/* Top Section */}
    <div className="flex flex-col gap-10 md:flex-row md:justify-between">

      {/* Logo + About */}
      <div className="text-center md:text-left">
        <a href="#top" className="inline-flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient font-heading text-sm font-bold text-white">
            W
          </span>
          <span className="font-heading text-lg font-semibold text-white">
            Waseel <span className="text-accent-light">360</span>
          </span>
        </a>

        <p className="mt-3 max-w-xs mx-auto md:mx-0 text-sm text-slate-400">
          One connected view for sales, service, and support.
        </p>
      </div>

      {/* Links Section */}
      <div className="grid grid-cols-2 gap-8 text-center sm:grid-cols-3 md:text-left">
        
        {/* Menu */}
        <div>
          <h4 className="text-sm font-semibold text-white">Menu</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href="#features" className="hover:text-accent-light transition">
                Features
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-accent-light transition">
                About
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-sm font-semibold text-white">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href="mailto:sufiyannizam@gmail.com" className="hover:text-accent-light">
                sufiyannizam@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+923333352188" className="hover:text-accent-light">
                +92 333 3352188
              </a>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="text-sm font-semibold text-white">Connection</h4>
          <ul className="mt-3 space-y-2 text-sm break-all">
            <li>
              <a href="https://www.linkedin.com/in/sufyan-nizam-39521038a/" target="_blank" className="hover:text-accent-light">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/sufiyan_nizam/" target="_blank" className="hover:text-accent-light">
                Instagram
              </a>
            </li>
            <li>
              <a href="https://github.com/sufyiannizam-blip" target="_blank" className="hover:text-accent-light">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/@ketoonlife" target="_blank" className="hover:text-accent-light">
                YouTube
              </a>
            </li>
          </ul>
        </div>

      </div>
    </div>

    {/* Bottom */}
    <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
      © {new Date().getFullYear()} Waseel 360. All rights reserved.
    </div>

  </div>
</footer>
    </>
  )
}

