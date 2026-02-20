import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { UtensilsCrossed, Clock, CalendarIcon } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

const categories = [
  { key: "starters", label: "Starters" },
  { key: "main_course", label: "Main Course" },
  { key: "desserts", label: "Desserts" },
  { key: "beverages", label: "Beverages" },
];

const timeSlots = ["12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"];

export default function DiningPage() {
  const [menuItems, setMenuItems] = useState([]);
  const [resDate, setResDate] = useState(null);
  const [resForm, setResForm] = useState({ name: "", email: "", phone: "", time: "", guests: 2, special_requests: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get(`${API}/menu`).then(r => setMenuItems(r.data)).catch(() => {});
  }, []);

  const handleReservation = async (e) => {
    e.preventDefault();
    if (!resDate || !resForm.time) { toast.error("Please select date and time"); return; }
    setLoading(true);
    try {
      await axios.post(`${API}/reservations`, {
        ...resForm,
        date: format(resDate, "yyyy-MM-dd"),
      });
      toast.success("Table reserved successfully! We'll confirm shortly.");
      setResForm({ name: "", email: "", phone: "", time: "", guests: 2, special_requests: "" });
      setResDate(null);
    } catch (err) {
      toast.error(err.response?.data?.detail || "Reservation failed");
    } finally { setLoading(false); }
  };

  const getItemsByCategory = (cat) => menuItems.filter(item => item.category === cat);

  return (
    <main data-testid="dining-page">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/35420084/pexels-photo-35420084.jpeg" alt="Fine Dining" className="w-full h-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Culinary Excellence</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-heading text-5xl md:text-7xl text-warm">
            Fine <span className="italic text-gold">Dining</span>
          </motion.h1>
        </div>
      </section>

      {/* Menu */}
      <section className="py-20 md:py-32 bg-rich relative noise-overlay">
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">The Menu</p>
            <h2 className="font-heading text-4xl md:text-5xl text-warm">A Feast for the Senses</h2>
          </motion.div>

          <Tabs defaultValue="starters" className="w-full">
            <TabsList className="grid grid-cols-4 bg-royal/50 border border-gold/20 rounded-none mb-8 h-auto" data-testid="menu-tabs">
              {categories.map(c => (
                <TabsTrigger key={c.key} value={c.key} data-testid={`menu-tab-${c.key}`} className="rounded-none py-3 text-xs uppercase tracking-widest text-warm/50 data-[state=active]:bg-gold data-[state=active]:text-rich">
                  {c.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {categories.map(c => (
              <TabsContent key={c.key} value={c.key} className="space-y-4">
                {getItemsByCategory(c.key).map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex justify-between items-start py-4 border-b border-warm/10 last:border-0"
                    data-testid={`menu-item-${item.id}`}
                  >
                    <div className="flex-1">
                      <h4 className="font-heading text-lg text-warm">{item.name}</h4>
                      <p className="text-warm/40 text-sm mt-1">{item.description}</p>
                    </div>
                    <span className="text-gold font-heading text-lg ml-4 shrink-0">&#8377;{item.price}</span>
                  </motion.div>
                ))}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Reservation */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-royal to-rich">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp}>
              <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Reserve Your Table</p>
              <h2 className="font-heading text-4xl md:text-5xl text-warm mb-6">An Evening to Remember</h2>
              <p className="text-warm/50 leading-relaxed mb-8">
                Whether it's a romantic dinner for two or a celebration with friends, our restaurant offers
                an unforgettable culinary journey. Book your table and let us create a memorable experience.
              </p>
              <div className="flex items-center gap-4 text-warm/40 text-sm">
                <Clock size={16} className="text-gold" />
                <span>Lunch: 12:00 PM - 3:00 PM | Dinner: 7:00 PM - 11:00 PM</span>
              </div>
            </motion.div>

            <motion.div {...fadeUp}>
              <form onSubmit={handleReservation} className="glass-card p-8 space-y-4" data-testid="reservation-form">
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Name</Label>
                  <Input data-testid="reservation-name" value={resForm.name} onChange={e => setResForm({...resForm, name: e.target.value})} required className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gold text-xs uppercase tracking-widest">Email</Label>
                    <Input type="email" data-testid="reservation-email" value={resForm.email} onChange={e => setResForm({...resForm, email: e.target.value})} required className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
                  </div>
                  <div>
                    <Label className="text-gold text-xs uppercase tracking-widest">Phone</Label>
                    <Input data-testid="reservation-phone" value={resForm.phone} onChange={e => setResForm({...resForm, phone: e.target.value})} required className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gold text-xs uppercase tracking-widest">Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" data-testid="reservation-date-picker" className="w-full mt-1 justify-start bg-transparent border-warm/20 text-warm hover:bg-warm/5 rounded-none">
                          <CalendarIcon className="mr-2 h-4 w-4 text-gold" />
                          {resDate ? format(resDate, "MMM dd, yyyy") : "Select date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-royal border-gold/20">
                        <Calendar mode="single" selected={resDate} onSelect={setResDate} disabled={(d) => d < new Date()} className="text-warm" />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label className="text-gold text-xs uppercase tracking-widest">Time</Label>
                    <Select value={resForm.time} onValueChange={v => setResForm({...resForm, time: v})}>
                      <SelectTrigger data-testid="reservation-time-select" className="mt-1 bg-transparent border-warm/20 text-warm rounded-none">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent className="bg-royal border-gold/20 text-warm">
                        {timeSlots.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Guests</Label>
                  <Input type="number" min={1} max={20} data-testid="reservation-guests" value={resForm.guests} onChange={e => setResForm({...resForm, guests: parseInt(e.target.value)})} className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
                </div>
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Special Requests</Label>
                  <Textarea data-testid="reservation-requests" value={resForm.special_requests} onChange={e => setResForm({...resForm, special_requests: e.target.value})} className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold resize-none" rows={2} />
                </div>
                <Button type="submit" disabled={loading} data-testid="submit-reservation-btn" className="w-full bg-gold text-rich hover:bg-gold-hover rounded-none py-3 text-xs uppercase tracking-[0.25em]">
                  {loading ? "Reserving..." : "Reserve Table"}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
