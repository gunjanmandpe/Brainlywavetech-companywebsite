import { motion } from "framer-motion";
import { Target, Eye, Lightbulb, ArrowRight, ShieldCheck, Award, Users } from "lucide-react";

const cards = [
  {
    icon: Lightbulb,
    title: "Our Story",
    desc: "Brainly Wave Tech Solution started with a simple vision: to bridge the gap between complex technology and business success. Today, we are a leading choice for digital transformation.",
    color: "197 100% 50%",
    grad: "linear-gradient(135deg, hsl(197, 100%, 50%), hsl(222, 100%, 65%))",
  },
  {
    icon: Target,
    title: "Our Mission",
    desc: "To empower global businesses with high-performance digital tools that drive measurable growth, foster innovation, and create lasting market leadership.",
    color: "221 83% 53%",
    grad: "linear-gradient(135deg, hsl(221, 83%, 53%), hsl(197, 100%, 50%))",
  },
  {
    icon: Eye,
    title: "Our Vision",
    desc: "To become the global benchmark for creative technology solutions, recognized for our commitment to quality, integrity, and future-ready innovation.",
    color: "215 25% 27%",
    grad: "linear-gradient(135deg, hsl(215, 25%, 27%), hsl(222, 47%, 11%))",
  },
];

const AboutSection = () => (
  <section id="about" className="section-padding bg-white relative overflow-hidden">
    <div className="container mx-auto relative z-10">
      <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
        {/* Left: Content */}
        <div className="flex-1 text-left">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#1fb6ff] font-extrabold uppercase tracking-[0.2em] text-xs mb-4 block">Trusted Partner</span>
            <h2 className="text-4xl md:text-6xl font-black text-[#111827] leading-tight mb-8">
              We Are <span className="text-[#1fb6ff]">Revolutionizing</span> The Digital Landscape
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mb-10 font-medium">
              At Brainly Wave, we don't just build software; we architect experiences. Our team of expert developers and designers work tirelessly to ensure your business stays ahead in an ever-evolving digital world.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1fb6ff]/10 flex items-center justify-center text-[#1fb6ff] shrink-0">
                     <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#111827] mb-1">Quality Focused</h4>
                    <p className="text-sm text-slate-500">Industry standard code & designs.</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1fb6ff]/10 flex items-center justify-center text-[#1fb6ff] shrink-0">
                     <Award size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#111827] mb-1">Expert Team</h4>
                    <p className="text-sm text-slate-500">Passionate & dedicated pros.</p>
                  </div>
               </div>
            </div>

            <div className="mt-12">
               <a href="#contact" className="btn-primary">
                 Get Started Now <ArrowRight size={18} />
               </a>
            </div>
          </motion.div>
        </div>

        {/* Right: Modern Feature Grid (No Numbers) */}
        <div className="flex-1 grid gap-6 sm:grid-cols-2">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: 0.2 }}
              className="bg-[#111827] p-8 rounded-3xl text-white sm:mt-12 flex flex-col items-center text-center justify-center"
            >
                <div className="w-16 h-16 rounded-full bg-[#1fb6ff]/20 flex items-center justify-center text-[#1fb6ff] mb-4">
                  <ShieldCheck size={32} />
                </div>
                <div className="text-xl font-black mb-1">Guaranteed</div>
                <div className="text-xs font-bold uppercase tracking-widest opacity-60">Success Results</div>
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: false, amount: 0.2 }}
               transition={{ delay: 0.4 }}
               className="bg-[#1fb6ff] p-8 rounded-3xl text-white flex flex-col items-center text-center justify-center"
            >
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-white mb-4">
                  <Award size={32} />
                </div>
                <div className="text-xl font-black mb-1">Certified</div>
                <div className="text-xs font-bold uppercase tracking-widest opacity-80">Tech Excellence</div>
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: false, amount: 0.2 }}
               transition={{ delay: 0.5 }}
               className="bg-slate-100 p-8 rounded-3xl col-span-full border border-slate-200"
            >
               <div className="flex items-center gap-4 mb-4">
                  <Users className="text-[#1fb6ff]" />
                  <span className="font-bold text-[#111827] uppercase tracking-widest text-xs">Our Global Reach</span>
               </div>
               <p className="text-[#111827] font-bold text-xl leading-relaxed">
                 Partnering with visionary businesses worldwide to create a transformative digital impact.
               </p>
            </motion.div>
        </div>
      </div>

      {/* Cards Row */}
      <div className="grid md:grid-cols-3 gap-8 mt-12">
        {cards.map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15 }}
            className="p-10 rounded-3xl bg-slate-50 border border-slate-200 group hover:border-[#1fb6ff]/30 transition-all duration-500 shadow-sm hover:shadow-xl"
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-white shadow-lg shadow-[#1fb6ff]/20"
              style={{ background: card.grad }}
            >
              <card.icon size={30} />
            </div>
            <h3 className="text-2xl font-black text-[#111827] mb-4">{card.title}</h3>
            <p className="text-slate-600 leading-relaxed font-medium">
              {card.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
