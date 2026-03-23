import { motion } from "framer-motion";
import { Zap, Award, Users, Clock, TrendingUp, CheckCircle, ShieldCheck, HeartHandshake, Rocket, Code2 } from "lucide-react";

const reasons = [
  {
    icon: Rocket,
    title: "Cutting-edge Technology",
    desc: "We use the latest frameworks and tools to build future-proof digital solutions."
  },
  {
    icon: ShieldCheck,
    title: "Agile & Transparent",
    desc: "Our development process is completely open, keeping you informed at every step."
  },
  {
    icon: Users,
    title: "Dedicated Experts",
    desc: "Work with a hand-picked team of specialists focused solely on your success."
  },
  {
    icon: HeartHandshake,
    title: "Lifetime Support",
    desc: "We don't just launch and leave. We provide ongoing maintenance and support."
  },
  {
    icon: Code2,
    title: "Custom Built",
    desc: "No templates. Every line of code is written specifically for your business needs."
  },
  {
    icon: Award,
    title: "Guaranteed Quality",
    desc: "Rigorous testing and QA ensure your product works perfectly on all devices."
  }
];

const WhyChooseUs = () => (
  <section id="why-us" className="py-20 bg-[#111827] relative overflow-hidden">
    {/* Background accent */}
    <div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] opacity-10 blur-[140px] pointer-events-none"
      style={{ background: "linear-gradient(90deg, #1fb6ff, #0070f3)" }}
    />

    <div className="container mx-auto relative z-10 px-4">
      {/* Header - Reduced spacing */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <span className="text-[#1fb6ff] font-extrabold uppercase tracking-[0.2em] text-xs mb-3 block">Our Distinction</span>
        <h2 className="text-3xl md:text-5xl font-black mt-2 text-white">
          Why Partner With <span className="text-[#1fb6ff]">Us</span>
        </h2>
        <div className="h-1 w-20 bg-[#1fb6ff] mx-auto mt-4 rounded-full" />
      </motion.div>

      {/* Points Grid (No Numbers) */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reasons.map((reason, i) => (
          <motion.div
            key={reason.title}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl group hover:border-[#1fb6ff]/30 transition-all duration-500"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#1fb6ff]/10 flex items-center justify-center text-[#1fb6ff] mb-6 group-hover:bg-[#1fb6ff] group-hover:text-white transition-all duration-300">
               <reason.icon size={24} />
            </div>
            <h3 className="text-xl font-black text-white mb-3">{reason.title}</h3>
            <p className="text-sm text-white/60 leading-relaxed font-medium">
              {reason.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA Block - Reduced size as requested
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-16 p-8 md:p-10 rounded-[1.5rem] bg-gradient-to-r from-[#1fb6ff] to-[#0070f3] text-center text-white shadow-xl shadow-blue-500/10 max-w-4xl mx-auto"
      >
        <h3 className="text-2xl md:text-3xl font-black mb-4 tracking-tight">Ready to scale your business?</h3>
        <p className="text-white/80 text-sm mb-8 max-w-xl mx-auto font-medium">
          Let's combine our expertise with your vision to create something truly extraordinary.
        </p>
        <a href="#contact" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-[#111827] rounded-lg font-black text-sm transition-transform hover:scale-105">
           Consult Our Technical Team <TrendingUp size={16} />
        </a>
      </motion.div> */}
    </div>
  </section>
);

export default WhyChooseUs;
