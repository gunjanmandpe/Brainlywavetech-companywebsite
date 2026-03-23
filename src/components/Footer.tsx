import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin, Github, Send, ArrowRight, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  "Quick Support": [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Our Services", href: "#services" },
    { label: "Contact Us", href: "#contact" },
  ],
  "Our Solutions": [
    { label: "Web Development", href: "#services" },
    { label: "Mobile App Development", href: "#services" },
    { label: "Digital Marketing", href: "#services" },
    { label: "Social Management", href: "#services" },
  ],
};

const socials = [
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
];

const Footer = () => (
  <footer className="bg-[#111827] text-white pt-24 pb-12 relative overflow-hidden">
    {/* Background Glow */}
    <div
      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] opacity-10 blur-[150px] pointer-events-none"
      style={{ background: "#1fb6ff" }}
    />

    <div className="container mx-auto px-4 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        {/* Brand Section */}
        <div className="lg:col-span-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          <a href="#home" className="flex items-center gap-4 mb-8 justify-center lg:justify-start">
            <img src="/brainly-logo.png" alt="logo" className="w-14 h-14 rounded-full" />
            <div className="flex flex-col items-center lg:items-start">
              <span className="font-black text-xl tracking-tighter leading-none">
                BRAINLY <span className="text-[#1fb6ff]">WAVE</span>
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/40 mt-1">Tech Solution</span>
            </div>
          </a>
          <p className="text-white/50 leading-relaxed mb-8 font-medium max-w-sm mx-auto lg:mx-0">
            We architect digital experiences that scale. Our mission is to empower businesses through innovative technology and creative design.
          </p>
          <div className="flex justify-center lg:justify-start gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-[#1fb6ff] hover:text-white hover:border-[#1fb6ff] transition-all duration-300"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Link Groups */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title} className="text-center lg:text-left">
            <h4 className="text-lg font-black mb-8 text-[#1fb6ff] tracking-tight">{title}</h4>
            <ul className="space-y-4">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-white/60 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center justify-center lg:justify-start gap-2 group underline-offset-4 hover:underline"
                  >
                   <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity hidden lg:block" /> {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact Strip */}
        <div className="text-center lg:text-left">
          <h4 className="text-lg font-black mb-8 text-[#1fb6ff] tracking-tight">Direct Connect</h4>
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 text-white/60">
               <Mail size={20} className="text-[#1fb6ff] shrink-0" />
               <div className="text-sm">
                  <p className="font-bold text-white/40 uppercase text-[10px] tracking-widest mb-1">Email Us</p>
                  <p className="font-medium text-white/80">brainlywave@gmail.com</p>
               </div>
            </div>
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 text-white/60">
               <Phone size={20} className="text-[#1fb6ff] shrink-0" />
               <div className="text-sm">
                  <p className="font-bold text-white/40 uppercase text-[10px] tracking-widest mb-1">Call Support</p>
                  <p className="font-medium text-white/80">+91 95454 61603</p>
               </div>
            </div>
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 text-white/60">
               <MapPin size={20} className="text-[#1fb6ff] shrink-0" />
               <div className="text-sm">
                  <p className="font-bold text-white/40 uppercase text-[10px] tracking-widest mb-1">Our Base</p>
                  <p className="font-medium text-white/80">Nagpur, MS, India</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal */}
      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm text-white/30 font-medium tracking-wide text-center md:text-left px-4 md:px-0">
          © {new Date().getFullYear()} BRAINLY WAVE TECH SOLUTION. POWERED BY INNOVATION.
        </p>
        <div className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-4 text-xs font-bold text-white/30 uppercase tracking-widest px-4 md:px-0">
           <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
           <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
