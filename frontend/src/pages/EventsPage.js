import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Cake, Briefcase, CalendarIcon } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const eventTypes = [
  {
    icon: Heart, title: "Wedding Celebrations",
    desc: "From intimate ceremonies to grand receptions, let us make your special day truly unforgettable with our luxurious venues and impeccable service.",
    img: "https://images.pexels.com/photos/15621210/pexels-photo-15621210.jpeg",
  },
  {
    icon: Cake, title: "Birthday Parties",
    desc: "Celebrate another year of life in style. Our rooftop and banquet spaces provide the perfect backdrop for birthdays of all sizes.",
    img: "https://images.unsplash.com/photo-1712314947761-a8d718bd8c32",
  },
  {
    icon: Briefcase, title: "Corporate Events",
    desc: "From conferences to team celebrations, our versatile spaces and state-of-the-art facilities ensure your corporate events leave a lasting impression.",
    img: "https://images.pexels.com/photos/33803739/pexels-photo-33803739.jpeg",
  },
];

export default function EventsPage() {
  const [eventDate, setEventDate] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", event_type: "", estimated_guests: 50, message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!eventDate || !form.event_type) { toast.error("Please select event type and date"); return; }
    setLoading(true);
    try {
      await axios.post(`${API}/events`, {
        ...form,
        preferred_date: format(eventDate, "yyyy-MM-dd"),
      });
      toast.success("Inquiry submitted! Our events team will contact you within 24 hours.");
      setForm({ name: "", email: "", phone: "", event_type: "", estimated_guests: 50, message: "" });
      setEventDate(null);
    } catch (err) {
      toast.error(err.response?.data?.detail || "Submission failed");
    } finally { setLoading(false); }
  };

  return (
    <main data-testid="events-page">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/15621210/pexels-photo-15621210.jpeg" alt="Events" className="w-full h-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Celebrate With Us</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-heading text-5xl md:text-7xl text-warm">
            Events & <span className="italic text-gold">Celebrations</span>
          </motion.h1>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-20 md:py-32 bg-rich relative noise-overlay">
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Our Expertise</p>
            <h2 className="font-heading text-4xl md:text-5xl text-warm">Every Occasion Deserves the Best</h2>
          </motion.div>
          <div className="space-y-12">
            {eventTypes.map((event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}
                data-testid={`event-type-${i}`}
              >
                <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="overflow-hidden">
                    <img src={event.img} alt={event.title} className="w-full h-80 object-cover img-hover" />
                  </div>
                </div>
                <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <event.icon size={32} className="text-gold mb-4" strokeWidth={1.5} />
                  <h3 className="font-heading text-3xl text-warm mb-4">{event.title}</h3>
                  <p className="text-warm/50 leading-relaxed">{event.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-royal to-rich">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="text-center mb-12">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Get In Touch</p>
            <h2 className="font-heading text-4xl md:text-5xl text-warm">Plan Your Event</h2>
            <p className="text-warm/50 mt-4">Fill in the details and our events team will create a personalized proposal for you.</p>
          </motion.div>

          <motion.div {...fadeUp}>
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-12 space-y-6" data-testid="event-inquiry-form">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Full Name</Label>
                  <Input data-testid="event-name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
                </div>
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Email</Label>
                  <Input type="email" data-testid="event-email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Phone</Label>
                  <Input data-testid="event-phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
                </div>
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Event Type</Label>
                  <Select value={form.event_type} onValueChange={v => setForm({...form, event_type: v})}>
                    <SelectTrigger data-testid="event-type-select" className="mt-1 bg-transparent border-warm/20 text-warm rounded-none">
                      <SelectValue placeholder="Select event type" />
                    </SelectTrigger>
                    <SelectContent className="bg-royal border-gold/20 text-warm">
                      <SelectItem value="wedding">Wedding</SelectItem>
                      <SelectItem value="birthday">Birthday</SelectItem>
                      <SelectItem value="corporate">Corporate Event</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Preferred Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" data-testid="event-date-picker" className="w-full mt-1 justify-start bg-transparent border-warm/20 text-warm hover:bg-warm/5 rounded-none">
                        <CalendarIcon className="mr-2 h-4 w-4 text-gold" />
                        {eventDate ? format(eventDate, "MMM dd, yyyy") : "Select date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-royal border-gold/20">
                      <Calendar mode="single" selected={eventDate} onSelect={setEventDate} disabled={(d) => d < new Date()} className="text-warm" />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Estimated Guests</Label>
                  <Input type="number" min={10} data-testid="event-guests" value={form.estimated_guests} onChange={e => setForm({...form, estimated_guests: parseInt(e.target.value)})} className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
                </div>
              </div>
              <div>
                <Label className="text-gold text-xs uppercase tracking-widest">Additional Details</Label>
                <Textarea data-testid="event-message" value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold resize-none" rows={4} />
              </div>
              <Button type="submit" disabled={loading} data-testid="submit-event-inquiry-btn" className="w-full bg-gold text-rich hover:bg-gold-hover rounded-none py-4 text-xs uppercase tracking-[0.25em]">
                {loading ? "Submitting..." : "Submit Inquiry"}
              </Button>
            </form>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
