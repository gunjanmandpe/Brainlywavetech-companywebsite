import { motion } from "framer-motion";
import { Globe, Smartphone, Share2, TrendingUp, ArrowRight, Check } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Custom, responsive websites built with modern technologies that convert visitors into customers. We build everything from landing pages to complex web applications, ensuring blazing speed and top-tier design quality.",
    color: "197 100% 50%",
    grad: "linear-gradient(135deg, hsl(197, 100%, 50%), hsl(222, 100%, 65%))",
    tag: "High Quality",
    img: "/website.webp",
    features: ["Custom UI/UX Design", "SEO Optimized", "Full-stack Dev", "Fast Performance"],
  },
  {
    icon: Smartphone,
    title: "App Development",
    desc: "Native and cross-platform mobile applications that deliver seamless user experiences. From ideation to App Store launch, we handle the entire journey with pixel-perfect UI and scalable architecture.",
    color: "222 100% 65%",
    grad: "linear-gradient(135deg, hsl(222, 100%, 65%), hsl(197, 100%, 50%))",
    tag: null,
    img: "/mobileapp.jpg",
    features: ["iOS & Android", "React Native / Flutter", "API Integration", "App Store Launch"],
  },
  {
    icon: Share2,
    title: "Social Media Management",
    desc: "Strategic social presence that builds your brand, engages audiences, and drives real results. We create viral content, manage communities, and turn followers into loyal customers.",
    color: "215 25% 27%",
    grad: "linear-gradient(135deg, hsl(215, 25%, 27%), hsl(222, 47%, 11%))",
    tag: null,
    img: "/socialmedia.webp",
    features: ["Content Strategy", "Community Mgmt", "Analytics Reports", "Brand Voice"],
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    desc: "Data-driven marketing campaigns that maximize ROI and accelerate your business growth. From SEO to paid ads, we use every channel to get your brand in front of the right audience.",
    color: "145 80% 50%",
    grad: "linear-gradient(135deg, hsl(145, 80%, 50%), hsl(197, 100%, 50%))",
    tag: null,
    img: "/digitalmarcketing.webp",
    features: ["SEO / SEM", "Google Ads", "Email Campaigns", "Performance Analytics"],
  },
];

const ServicesSection = () => (
  <section id="services" className="py-20 bg-white relative overflow-hidden">
    <div className="container mx-auto relative z-10 px-4">
      {/* Header - Reduced spacing */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-center mb-16"
      >
        <span className="text-[#1fb6ff] font-extrabold uppercase tracking-[0.2em] text-[10px] mb-3 block">Our Expertise</span>
        <h2 className="text-3xl md:text-5xl font-black mt-2 text-[#111827]">
          Professional <span className="text-[#1fb6ff]">Digital Solutions</span>
        </h2>
        <div className="h-1.5 w-20 bg-[#1fb6ff] mx-auto mt-4 rounded-full" />
      </motion.div>

      {/* Service rows: alternating image/content - Reduced vertical gap */}
      <div className="space-y-24">
        {services.map((s, idx) => {
          const isEven = idx % 2 === 0;
          const Icon = s.icon;

          return (
            <div
              key={s.title}
              className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-10 lg:gap-16`}
            >
              {/* Image side - Reduced size for more emphasis on content */}
              <motion.div
                className="lg:flex-[0.4] w-full relative"
                initial={{ opacity: 0, x: isEven ? -100 : 100, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 50, damping: 15 }}
              >
                <div
                  className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl opacity-5 pointer-events-none z-0"
                  style={{ background: `hsl(${s.color})` }}
                />

                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full max-w-md lg:max-w-lg mx-auto rounded-3xl object-cover relative z-10 shadow-2xl border-4 border-[#1fb6ff]/10"
                />
              </motion.div>

              {/* Content side - Expanded and more highlighted */}
              <motion.div
                className="lg:flex-[0.6] w-full"
                initial={{ opacity: 0, x: isEven ? 100 : -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.1, type: "spring", stiffness: 50, damping: 15 }}
              >
                <div className="flex items-center gap-5 mb-6">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#1fb6ff]/20 text-white"
                    style={{ background: s.grad }}
                  >
                    <Icon size={28} />
                  </div>
                  <h3 className="text-3xl md:text-5xl font-black text-[#111827]">{s.title}</h3>
                </div>

                <p className="text-lg leading-relaxed mb-8 text-slate-800 font-bold tracking-tight border-l-4 border-[#1fb6ff] pl-6 py-2 bg-[#1fb6ff]/5 rounded-r-xl">
                  {s.desc}
                </p>

                {/* Feature List - Reduced gaps */}
                <div className="grid grid-cols-2 gap-y-4 mb-8">
                  {s.features.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#1fb6ff]/10 flex items-center justify-center text-[#1fb6ff] shrink-0">
                        <Check size={12} strokeWidth={4} />
                      </div>
                      <span className="text-sm md:text-base font-bold text-slate-700 tracking-tight">{f}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className="btn-primary inline-flex items-center !px-8 !py-3.5 text-sm"
                >
                  Initiate Consultation <ArrowRight size={16} />
                </a>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default ServicesSection;
