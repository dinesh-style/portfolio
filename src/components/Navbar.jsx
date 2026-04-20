import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar({ links, logo }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      className="sticky top-4 z-50 section-shell"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav className="glass-panel rounded-full px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <a className="flex min-w-0 items-center gap-3" href="#home">
            <div className="h-12 w-12 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              <img alt="EducationCare logo" className="h-full w-full object-cover" src={logo} />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-bold text-slate-950">
                educationcare.in
              </p>
              <p className="truncate text-xs font-semibold tracking-[0.18em] text-slate-500 uppercase">
                Admission Consultancy
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                className="text-sm font-semibold text-slate-700 transition duration-200 hover:text-brand-blue"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
            <a
              className="rounded-full bg-brand-blue px-5 py-3 text-sm font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#094c88]"
              href="#scholarship"
            >
              Free Counseling
            </a>
          </div>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 lg:hidden"
            onClick={() => setOpen((current) => !current)}
            type="button"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              className="mt-4 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white/90 lg:hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="flex flex-col p-2">
                {links.map((link) => (
                  <a
                    key={link.href}
                    className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-brand-blue"
                    href={link.href}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  className="mt-2 rounded-2xl bg-brand-blue px-4 py-3 text-center text-sm font-bold text-white"
                  href="#scholarship"
                  onClick={() => setOpen(false)}
                >
                  Get Free Counseling
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
