import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    text: "Brainly Wave transformed our online presence completely. Their team delivered a stunning website that increased our conversions by 200%. Highly recommended!",
    avatar: "SJ",
    rating: 5,
    color: "258 90% 66%",
  },
  {
    name: "Michael Chen",
    role: "Founder, GreenLeaf",
    text: "The mobile app they built for us exceeded all expectations. The UI is beautiful, performance is flawless, and they delivered ahead of schedule.",
    avatar: "MC",
    rating: 5,
    color: "197 100% 50%",
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director, Apex Co.",
    text: "Their digital marketing strategy doubled our social media engagement in just 3 months. They truly understand the digital landscape.",
    avatar: "ER",
    rating: 5,
    color: "320 80% 60%",
  },
  {
    name: "David Kim",
    role: "CTO, DataFlow",
    text: "Working with Brainly Wave was a fantastic experience. Their technical expertise and communication skills made the entire project seamless.",
    avatar: "DK",
    rating: 5,
    color: "145 80% 50%",
  },
];

const TestimonialsSection = () => {
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i + 1) % testimonials.length);
  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const t = testimonials[idx];

  return (
    <section id="testimonials" className="section-padding section-dark relative overflow-hidden">
      {/* BG */}
      <div
        className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[700px] h-[300px] opacity-10 blur-[120px] pointer-events-none"
        style={{ background: "linear-gradient(90deg, hsl(258,90%,66%), hsl(197,100%,50%))" }}
      />

      <div className="container mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-line" />
          <span className="chip mb-4 inline-block">Testimonials</span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 text-white">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-lg mt-6 max-w-xl mx-auto" style={{ color: "hsla(240,20%,75%,0.7)" }}>
            Real stories from real clients who trusted us with their vision.
          </p>
        </motion.div>

        {/* Mini testimonial cards - top row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {testimonials.map((testimonial, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className="text-left p-4 rounded-xl transition-all duration-300"
              style={{
                background: i === idx ? `hsla(${testimonial.color},0.12)` : "hsla(245,30%,9%,0.5)",
                border: i === idx ? `1px solid hsla(${testimonial.color},0.35)` : "1px solid hsla(258,90%,66%,0.08)",
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ background: `hsl(${testimonial.color})` }}
                >
                  {testimonial.avatar}
                </div>
                <span className="text-xs font-semibold text-white truncate">{testimonial.name}</span>
              </div>
              <p className="text-[10px] truncate" style={{ color: "hsla(240,20%,65%,0.6)" }}>
                {testimonial.role}
              </p>
            </button>
          ))}
        </motion.div>

        {/* Main testimonial card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-4xl mx-auto relative rounded-2xl p-8 md:p-14 overflow-hidden"
          style={{
            background: "hsla(245,30%,9%,0.7)",
            border: "1px solid hsla(258,90%,66%,0.15)",
            backdropFilter: "blur(20px)",
          }}
        >
          {/* Gradient top border */}
          <div
            className="absolute top-0 left-0 right-0 h-0.5"
            style={{ background: `linear-gradient(90deg, hsl(${t.color}), hsl(197,100%,50%))` }}
          />

          {/* Huge quote mark */}
          <Quote
            className="absolute top-8 left-8 opacity-8"
            size={80}
            style={{ color: `hsl(${t.color})` }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="relative z-10 text-center"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} fill={`hsl(${t.color})`} style={{ color: `hsl(${t.color})` }} />
                ))}
              </div>

              <p
                className="text-lg md:text-2xl leading-relaxed mb-10 font-medium italic"
                style={{ color: "hsla(240,20%,85%,0.9)" }}
              >
                "{t.text}"
              </p>

              <div className="flex items-center justify-center gap-4">
                <div
                  className="w-14 h-14 rounded-full font-black text-lg text-white flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `linear-gradient(135deg, hsl(${t.color}), hsl(197,100%,50%))`,
                    boxShadow: `0 8px 24px hsla(${t.color},0.4)`,
                  }}
                >
                  {t.avatar}
                </div>
                <div className="text-left">
                  <p className="font-bold text-white">{t.name}</p>
                  <p className="text-sm" style={{ color: "hsla(240,20%,65%,0.65)" }}>
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{
                background: "hsla(258,90%,66%,0.1)",
                border: "1px solid hsla(258,90%,66%,0.2)",
                color: "hsl(258,90%,70%)",
              }}
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === idx ? "28px" : "8px",
                    height: "8px",
                    background: i === idx
                      ? "linear-gradient(90deg, hsl(258,90%,66%), hsl(197,100%,50%))"
                      : "hsla(258,90%,66%,0.2)",
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{
                background: "hsla(258,90%,66%,0.1)",
                border: "1px solid hsla(258,90%,66%,0.2)",
                color: "hsl(258,90%,70%)",
              }}
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
