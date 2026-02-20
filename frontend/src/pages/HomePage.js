import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bed, UtensilsCrossed, Music, PartyPopper, Star, ArrowRight } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: "easeOut" },
};

const highlights = [
  { icon: Bed, title: "Luxury Rooms", desc: "Elegantly designed rooms with premium amenities and city views", link: "/rooms" },
  { icon: Music, title: "Rooftop Lounge", desc: "Stunning skyline views with live music, cocktails, and ambiance", link: "/rooftop" },
  { icon: UtensilsCrossed, title: "Fine Dining", desc: "Curated culinary experiences from master chefs", link: "/dining" },
  { icon: PartyPopper, title: "Events", desc: "Weddings, birthdays, and corporate celebrations", link: "/events" },
];

export default function HomePage() {
  const [testimonials, setTestimonials] = useState([]);
  const [newsEmail, setNewsEmail] = useState("");

  useEffect(() => {
    axios.get(`${API}/testimonials`).then(r => setTestimonials(r.data)).catch(() => {});
  }, []);

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!newsEmail) return;
    try {
      await axios.post(`${API}/newsletter`, { email: newsEmail });
      toast.success("Subscribed successfully!");
      setNewsEmail("");
    } catch { toast.error("Failed to subscribe"); }
  };

  return (
    <main data-testid="home-page">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1747095525296-13ebc4904d83"
            alt="Utsav Hotel Rooftop"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-gold text-xs sm:text-sm uppercase tracking-[0.4em] mb-6"
          >
            Welcome to Utsav
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-5xl md:text-7xl text-warm mb-6 leading-tight"
          >
            Experience Comfort,<br />
            <span className="italic text-gold">Celebrate in Style</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-warm/60 text-base md:text-lg mb-10 max-w-2xl mx-auto"
          >
            A luxury boutique hotel with a stunning rooftop lounge offering world-class dining,
            handcrafted cocktails, and unforgettable city views.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/rooms"
              data-testid="hero-book-now-btn"
              className="bg-gold text-rich px-10 py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-gold-hover transition-all duration-300"
            >
              Book Now
            </Link>
            <Link
              to="/dining"
              data-testid="hero-reserve-table-btn"
              className="border border-gold text-gold px-10 py-4 text-xs uppercase tracking-[0.25em] hover:bg-gold hover:text-rich transition-all duration-300"
            >
              Reserve a Table
            </Link>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-[1px] h-12 bg-gradient-to-b from-gold/0 to-gold/60" />
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 md:py-32 bg-rich relative noise-overlay">
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">What We Offer</p>
            <h2 className="font-heading text-4xl md:text-6xl text-warm">The Utsav Experience</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  to={item.link}
                  data-testid={`highlight-${item.title.toLowerCase().replace(/\s/g, '-')}`}
                  className="glass-card p-8 block group h-full"
                >
                  <item.icon size={32} className="text-gold mb-6" strokeWidth={1.5} />
                  <h3 className="font-heading text-xl text-warm mb-3">{item.title}</h3>
                  <p className="text-warm/50 text-sm leading-relaxed mb-4">{item.desc}</p>
                  <span className="text-gold text-xs uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                    Explore <ArrowRight size={14} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-royal to-rich">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeUp}>
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Our Story</p>
            <h2 className="font-heading text-4xl md:text-5xl text-warm mb-6">Where Luxury Meets Celebration</h2>
            <p className="text-warm/60 leading-relaxed mb-4">
              Utsav Hotel Rooftop Lounge is born from a simple yet powerful idea: every guest deserves
              to feel celebrated. Nestled in the heart of the city, our boutique hotel blends the warmth
              of Indian hospitality with contemporary luxury.
            </p>
            <p className="text-warm/60 leading-relaxed mb-8">
              From the meticulously designed rooms to the breathtaking rooftop lounge, every detail
              is crafted to create moments you'll treasure forever.
            </p>
            <Link
              to="/about"
              data-testid="home-learn-more-btn"
              className="border border-gold text-gold px-8 py-3 text-xs uppercase tracking-[0.25em] hover:bg-gold hover:text-rich transition-all duration-300 inline-block"
            >
              Learn More
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1588419651107-bb8e27af6ff5"
              alt="Rooftop ambiance"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-gold p-6 hidden md:block">
              <p className="text-rich font-heading text-3xl font-bold">10+</p>
              <p className="text-rich/70 text-xs uppercase tracking-widest">Years of Excellence</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-20 md:py-32 bg-rich relative noise-overlay">
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
            <motion.div {...fadeUp} className="text-center mb-16">
              <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Guest Voices</p>
              <h2 className="font-heading text-4xl md:text-6xl text-warm">What Our Guests Say</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass-card p-8"
                  data-testid={`testimonial-${i}`}
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} size={16} className="fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-warm/70 text-sm leading-relaxed mb-6 italic">"{t.comment}"</p>
                  <div className="flex justify-between items-center">
                    <p className="text-warm font-medium text-sm">{t.name}</p>
                    <span className="text-warm/30 text-xs">{t.source}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="py-20 md:py-32 bg-royal relative">
        <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
          <motion.div {...fadeUp}>
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Stay Connected</p>
            <h2 className="font-heading text-4xl md:text-5xl text-warm mb-4">Exclusive Offers Await</h2>
            <p className="text-warm/50 mb-10">Subscribe to our newsletter for special deals, event updates, and insider perks.</p>
            <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                placeholder="Enter your email"
                data-testid="home-newsletter-input"
                className="flex-1 bg-transparent border-b border-warm/20 focus:border-gold text-warm placeholder:text-warm/30 px-2 py-4 text-sm outline-none transition-all"
              />
              <button
                type="submit"
                data-testid="home-newsletter-submit"
                className="bg-gold text-rich px-8 py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-gold-hover transition-all shrink-0"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
