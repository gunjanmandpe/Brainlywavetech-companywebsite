import { motion } from "framer-motion";
import { ExternalLink, Eye } from "lucide-react";
import { useState } from "react";

const categories = ["All", "Web Development", "Mobile App Development", "Digital Marketing", "Social Media"];

const projects = [
  { title: "E-Commerce Platform", category: "Web Development", desc: "Full-stack e-commerce solution with payment integration and inventory management.", img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80", color: "258 90% 66%" },
  { title: "Fitness Tracker App", category: "Mobile App Development", desc: "Cross-platform fitness app with workout tracking, nutrition plans, and progress analytics.", img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=80", color: "197 100% 50%" },
  { title: "Restaurant Brand", category: "Digital Marketing", desc: "Complete digital rebrand with social strategy that boosted engagement by 300%.", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80", color: "320 80% 60%" },
  { title: "Real Estate Portal", category: "Web Development", desc: "Property listing platform with virtual tours and AI-powered recommendations.", img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80", color: "258 90% 66%" },
  { title: "Healthcare Dashboard", category: "Mobile App Development", desc: "Patient management system with real-time monitoring and analytics dashboards.", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80", color: "145 80% 50%" },
  { title: "Fashion Brand Launch", category: "Social Media", desc: "Social media strategy and content creation for a luxury fashion brand launch.", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80", color: "320 80% 60%" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const PortfolioSection = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="portfolio" className="section-padding section-mid relative overflow-hidden">
      {/* BG Accent */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] opacity-8 blur-[130px] pointer-events-none"
        style={{ background: "hsl(258,90%,66%)" }}
      />

      <div className="container mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="section-line" />
          <span className="chip mb-4 inline-block">Our Work</span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg mt-6 max-w-xl mx-auto" style={{ color: "hsla(240,20%,75%,0.7)" }}>
            A showcase of our most impactful work across industries and platforms.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300"
              style={
                active === cat
                  ? {
                      background: "linear-gradient(135deg, hsl(258,90%,66%), hsl(197,100%,50%))",
                      color: "white",
                      boxShadow: "0 4px 20px hsla(258,90%,66%,0.4)",
                    }
                  : {
                      background: "hsla(258,90%,66%,0.07)",
                      border: "1px solid hsla(258,90%,66%,0.15)",
                      color: "hsla(240,20%,70%,0.7)",
                    }
              }
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Cards grid */}
        <motion.div
          key={active}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filtered.map((p) => (
            <motion.div
              key={p.title}
              variants={cardVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group rounded-2xl overflow-hidden cursor-pointer relative"
              style={{
                background: "hsla(245,30%,9%,0.7)",
                border: "1px solid hsla(258,90%,66%,0.1)",
                backdropFilter: "blur(20px)",
              }}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-52">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
                  loading="lazy"
                />
                {/* Overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-center justify-center gap-3"
                  style={{ background: `hsla(${p.color},0.75)` }}
                >
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                    <Eye size={18} className="text-white" />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                    <ExternalLink size={18} className="text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <span
                  className="text-[11px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md"
                  style={{ background: `hsla(${p.color},0.12)`, color: `hsl(${p.color})` }}
                >
                  {p.category}
                </span>
                <h3 className="text-lg font-bold mt-3 mb-2 text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "hsla(240,20%,65%,0.7)" }}>
                  {p.desc}
                </p>
              </div>

              {/* Bottom gradient line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `hsl(${p.color})` }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a href="#contact" className="btn-outline">
            See all projects <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
