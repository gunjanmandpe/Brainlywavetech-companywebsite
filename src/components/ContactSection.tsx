import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Mail, Phone, CheckCircle2, ShieldCheck, Clock, CheckCircle } from "lucide-react";

const contactInfo = [
  { icon: MapPin, label: "Address", value: "Nagpur, Maharashtra, India", color: "197 100% 50%" },
  { icon: Mail, label: "Email", value: "brainlywave@gmail.com", color: "197 100% 50%" },
  { icon: Phone, label: "Phone", value: "95454 61603", color: "197 100% 50%" },
];

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="section-padding bg-white relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] opacity-[0.03] blur-[120px] pointer-events-none"
        style={{ background: "#1fb6ff" }}
      />

      <div className="container mx-auto relative z-10 px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-24"
        >
          <span className="text-[#1fb6ff] font-extrabold uppercase tracking-[0.2em] text-xs mb-4 block">Get In Touch</span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 text-[#111827]">
            Ready to <span className="text-[#1fb6ff]">Start a Project?</span>
          </h2>
          <div className="h-1.5 w-24 bg-[#1fb6ff] mx-auto mt-6 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="p-10 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm max-w-xl mx-auto lg:max-w-none w-full"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 gap-4"
                >
                  <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center text-green-500 border border-green-100 shadow-sm">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-black text-[#111827]">Message Sent Successfully</h3>
                  <p className="text-slate-500 font-medium">We'll get back to you shortly.</p>
                </motion.div>
              ) : (
                <>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="text-center sm:text-left">
                      <label htmlFor="name" className="text-sm font-bold text-slate-700 uppercase tracking-widest mb-3 block cursor-pointer">Full Name</label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-6 py-4 rounded-xl border border-slate-200 focus:border-[#1fb6ff] focus:ring-4 focus:ring-[#1fb6ff]/5 outline-none transition-all placeholder:text-slate-300 font-medium text-slate-900 text-center sm:text-left"
                        placeholder="e.g. John Doe"
                      />
                    </div>
                    <div className="text-center sm:text-left">
                      <label htmlFor="email" className="text-sm font-bold text-slate-700 uppercase tracking-widest mb-3 block cursor-pointer">Email Address</label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-6 py-4 rounded-xl border border-slate-200 focus:border-[#1fb6ff] focus:ring-4 focus:ring-[#1fb6ff]/5 outline-none transition-all placeholder:text-slate-300 font-medium text-slate-900 text-center sm:text-left"
                        placeholder="e.g. john@company.com"
                      />
                    </div>
                  </div>
                  <div className="text-center sm:text-left">
                    <label htmlFor="message" className="text-sm font-bold text-slate-700 uppercase tracking-widest mb-3 block cursor-pointer">Your Message</label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-6 py-4 rounded-xl border border-slate-200 focus:border-[#1fb6ff] focus:ring-4 focus:ring-[#1fb6ff]/5 outline-none transition-all placeholder:text-slate-300 resize-none font-medium text-slate-900 text-center sm:text-left"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center text-base py-5">
                    Initiate Project Consultation <Send size={20} />
                  </button>
                </>
              )}
            </form>
          </motion.div>

          {/* Info Side */}
          <div className="space-y-12 max-w-xl mx-auto lg:max-w-none w-full">
            <div className="grid gap-6">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-200 group hover:border-[#1fb6ff] transition-all duration-300 shadow-sm"
                >
                  <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center text-[#1fb6ff] shadow-sm group-hover:bg-[#1fb6ff] group-hover:text-white transition-all duration-300 shrink-0">
                    <info.icon size={28} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#1fb6ff] mb-1">{info.label}</h4>
                    <p className="text-lg font-bold text-[#111827]">{info.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Business Card (Points Only, No Numbers) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: 0.4 }}
              className="p-10 rounded-3xl bg-[#111827] text-white"
            >
               <h4 className="text-xl font-black mb-6 flex items-center justify-center lg:justify-start gap-3">
                 <ShieldCheck className="text-[#1fb6ff]" /> Why Message Us?
               </h4>
               <ul className="space-y-4">
                  {[
                    "Immediate project consultation",
                    "Expert technical assessment",
                    "Transparent pricing models",
                    "Priority development queuing"
                  ].map((p) => (
                    <li key={p} className="flex items-center lg:items-center justify-center lg:justify-start gap-3 text-white/70 font-medium">
                      <CheckCircle size={18} className="text-[#1fb6ff] shrink-0" /> {p}
                    </li>
                  ))}
               </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
