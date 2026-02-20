import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const contactInfo = [
  { icon: MapPin, title: "Visit Us", lines: ["42 Celebration Avenue", "City Center, Mumbai 400001"] },
  { icon: Phone, title: "Call Us", lines: ["+91 98765 43210", "+91 22 1234 5678"] },
  { icon: Mail, title: "Email Us", lines: ["hello@utsavhotel.com", "reservations@utsavhotel.com"] },
  { icon: Clock, title: "Hours", lines: ["Check-in: 2:00 PM", "Check-out: 12:00 PM", "Lounge: 5 PM - 1 AM"] },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Message sent! We'll get back to you shortly.");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to send message");
    } finally { setLoading(false); }
  };

  return (
    <main data-testid="contact-page">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-royal to-rich" />
        <div className="relative z-10 text-center px-6">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Get In Touch</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-heading text-5xl md:text-7xl text-warm">Contact <span className="italic text-gold">Us</span></motion.h1>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 bg-rich relative noise-overlay">
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {contactInfo.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 text-center"
                data-testid={`contact-info-${c.title.toLowerCase().replace(/\s/g, '-')}`}
              >
                <c.icon size={28} className="text-gold mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="font-heading text-lg text-warm mb-3">{c.title}</h3>
                {c.lines.map((line, j) => <p key={j} className="text-warm/50 text-sm">{line}</p>)}
              </motion.div>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div {...fadeUp}>
              <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Send a Message</p>
              <h2 className="font-heading text-3xl text-warm mb-8">We'd Love to Hear From You</h2>
              <form onSubmit={handleSubmit} className="space-y-5" data-testid="contact-form">
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Name</Label>
                  <Input data-testid="contact-name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gold text-xs uppercase tracking-widest">Email</Label>
                    <Input type="email" data-testid="contact-email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
                  </div>
                  <div>
                    <Label className="text-gold text-xs uppercase tracking-widest">Phone</Label>
                    <Input data-testid="contact-phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
                  </div>
                </div>
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Message</Label>
                  <Textarea data-testid="contact-message" value={form.message} onChange={e => setForm({...form, message: e.target.value})} required className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold resize-none" rows={5} />
                </div>
                <Button type="submit" disabled={loading} data-testid="submit-contact-btn" className="bg-gold text-rich hover:bg-gold-hover rounded-none px-8 py-3 text-xs uppercase tracking-[0.25em]">
                  <Send size={14} className="mr-2" />
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </motion.div>

            <motion.div {...fadeUp}>
              <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Find Us</p>
              <h2 className="font-heading text-3xl text-warm mb-8">Our Location</h2>
              <div className="overflow-hidden border border-gold/20">
                <iframe
                  title="Utsav Hotel Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.8027039779!2d72.8331!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA0JzMzLjYiTiA3MsKwNDknNTkuMiJF!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin"
                  width="100%"
                  height="400"
                  style={{ border: 0, filter: "grayscale(100%) invert(92%) contrast(83%)" }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  data-testid="google-map-iframe"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
