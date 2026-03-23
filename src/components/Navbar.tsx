import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, ArrowRight, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Track active section
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-4 bg-[#111827]/90 backdrop-blur-md shadow-xl" : "py-8 bg-transparent"
        }`}
      >
        {/* Optional Top Bar like reference image 1 */}
        {!scrolled && (
          <div className="absolute top-0 left-0 right-0 py-2 bg-white/5 border-b border-white/10 flex justify-center items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
            <div className="flex items-center gap-2">
              <Phone size={12} className="text-[#1fb6ff]" /> +91 95454 61603
            </div>
            <div className="hidden sm:block">Brainly Wave Tech Solution</div>
          </div>
        )}

        <div className="container mx-auto flex items-center justify-between px-6">
          {/* Logo Section */}
          <a href="#home" className="flex items-center gap-4 group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="relative"
            >
              <img
                src="/brainly-logo.png"
                alt="Brainly Wave Logo"
                className="w-16 h-16 object-contain rounded-full shadow-2xl"
                style={{
                  filter: "drop-shadow(0 0 10px hsla(197, 100%, 50%, 0.4))",
                }}
              />
            </motion.div>
            <div className="flex flex-col">
              <span className="font-black text-2xl tracking-tighter text-white leading-none">
                BRAINLY <span className="text-[#1fb6ff]">WAVE</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50 leading-none mt-1">Tech Solution</span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((l) => {
              const sectionId = l.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  className={`text-sm font-bold uppercase tracking-widest transition-all duration-300 relative py-1 ${
                    isActive ? "text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {l.label}
                  {isActive && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[#1fb6ff]"
                    />
                  )}
                </a>
              );
            })}

            <a href="#contact" className="btn-primary !py-3 font-bold !px-6 text-xs uppercase tracking-widest bg-[#1fb6ff] text-white">
              Get in Touch <ArrowRight size={14} />
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="flex md:hidden items-center relative z-[70]">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              className="p-3 rounded-xl bg-white/5 border border-white/10 text-white"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`fixed left-0 right-0 z-[49] shadow-2xl overflow-hidden backdrop-blur-xl bg-[#111827]/98 pt-24 pb-12 px-6 sm:px-12 md:hidden ${
              scrolled ? "top-0" : "top-0"
            }`}
          >
            <div className="flex flex-col gap-6 pt-12">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-xl font-bold text-white hover:text-[#1fb6ff] transition-colors uppercase tracking-widest border-b border-white/5 pb-4"
                  onClick={() => setMobileOpen(false)}
                >
                  {l.label}
                </motion.a>
              ))}
              
              <div className="mt-8 flex flex-col gap-4">
                <div className="flex items-center gap-3 text-white/40 font-bold uppercase tracking-[0.3em] text-[10px]">
                  <Phone size={14} className="text-[#1fb6ff]" /> +91 95454 61603
                </div>
                <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.5em]">Setting the Trend</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
