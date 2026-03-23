import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles, Code2, Zap, Star, ShieldCheck } from "lucide-react";

const HeroSection = () => {
  const words = ["Empowering", "Your", "Business", "with", "Brainly", "Wave"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.35, 
        delayChildren: 0.6 
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 15, visibility: "hidden" as any },
    visible: {
      opacity: 1,
      y: 0,
      visibility: "visible" as any,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center overflow-hidden pt-36 pb-24"
    >
      {/* Background Image with Original Overlay Tone */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "linear-gradient(rgba(17, 24, 39, 0.85), rgba(17, 24, 39, 0.95)), url('/hero-bg.avif')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Grid overlay for texture */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none z-0"
        style={{
          backgroundImage: `linear-gradient(hsla(197,100%,50%,0.2) 1px, transparent 1px), linear-gradient(90deg, hsla(197,100%,50%,0.2) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="container mx-auto relative z-10 px-6 text-center text-white">
        {/* Animated Heading - Word by Word Typography */}
        <motion.h1
          className="flex flex-wrap justify-center gap-x-5 gap-y-3 mx-auto max-w-5xl mb-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
        >
          {words.map((word, index) => (
            <motion.span
              key={index}
              variants={wordVariants}
              className={`text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tight drop-shadow-2xl ${
                word === "Brainly" || word === "Wave" ? "text-[#1fb6ff]" : "text-white"
              }`}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl lg:text-2xl mb-10 max-w-4xl mx-auto text-white/80 leading-relaxed font-medium"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 2.2 }}
        >
          Delivering future-ready software to accelerate growth and innovation.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 2.4 }}
        >
          <a href="#contact" className="btn-primary px-12 py-5 text-base rounded-lg bg-[#1fb6ff] text-white justify-center min-w-[240px]">
              Get Started <ArrowRight size={22} />
          </a>
          <a href="#services" className="px-12 py-5 border-2 border-white/20 hover:border-white text-white rounded-lg transition-all duration-300 font-bold tracking-wide text-base bg-white/5 backdrop-blur-sm justify-center min-w-[240px]">
            Explore Solutions
          </a>
        </motion.div>
      </div>

      {/* Feature Strip */}
      {/* <div className="container mx-auto px-4 relative z-10 w-full mt-16 mb-12">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-0 max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-white/10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 2.8 }}
        >
          {[
            { icon: <Zap size={24} />, label: "Fast & Scalable", color: "bg-[#1fb6ff]" },
            { icon: <ShieldCheck size={24} />, label: "Secure & Trusted", color: "bg-white text-[#111827]" },
            { icon: <Star size={24} />, label: "Verified Excellence", color: "bg-[#1fb6ff]" },
          ].map((s, idx) => (
            <div key={idx} className={`py-8 px-6 flex flex-col items-center justify-center gap-2 ${s.color}`}>
              <div className="mb-1">{s.icon}</div>
              <div className="text-xs md:text-sm font-black uppercase tracking-[0.2em]">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div> */}

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 hover:text-white transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[10px] font-bold uppercase tracking-widest mb-1">Scroll For More</span>
        <ChevronDown size={22} />
      </motion.a>
    </section>
  );
};

export default HeroSection;
