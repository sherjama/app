import { motion } from "framer-motion";
import { Music, GlassWater, Camera, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const galleryImages = [
  { url: "https://images.unsplash.com/photo-1670407621730-dbd147b78207", alt: "City view from rooftop", span: "md:col-span-8 md:row-span-2" },
  { url: "https://images.pexels.com/photos/9418649/pexels-photo-9418649.jpeg", alt: "Live saxophone performance", span: "md:col-span-4" },
  { url: "https://images.pexels.com/photos/8916535/pexels-photo-8916535.jpeg", alt: "Signature cocktail", span: "md:col-span-4" },
  { url: "https://images.unsplash.com/photo-1588419651107-bb8e27af6ff5", alt: "Rooftop dining setup", span: "md:col-span-6" },
  { url: "https://images.pexels.com/photos/30141351/pexels-photo-30141351.jpeg", alt: "Lounge atmosphere", span: "md:col-span-6" },
];

const features = [
  { icon: GlassWater, title: "Craft Cocktails", desc: "Handcrafted cocktails by award-winning mixologists using premium spirits and fresh ingredients." },
  { icon: Music, title: "Live Music", desc: "Enjoy live jazz, saxophone sessions, and curated DJ nights every weekend on the rooftop." },
  { icon: Camera, title: "City Panorama", desc: "360-degree unobstructed views of the city skyline, perfect for sunset drinks and starlit dinners." },
  { icon: Sparkles, title: "Private Events", desc: "Reserve the rooftop for exclusive parties, proposals, and intimate celebrations under the stars." },
];

export default function RooftopPage() {
  return (
    <main data-testid="rooftop-page">
      {/* Hero */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1755914990988-2ea83eb5ea73" alt="Rooftop at night" className="w-full h-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Above the City</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-heading text-5xl md:text-7xl text-warm mb-6">
            The Rooftop<br /><span className="italic text-gold">Lounge</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-warm/60 text-base md:text-lg">
            Where the sky meets celebration. Craft cocktails, live music, and the most spectacular views in the city.
          </motion.p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 md:py-32 bg-rich relative noise-overlay">
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">The Experience</p>
            <h2 className="font-heading text-4xl md:text-5xl text-warm">Nights to Remember</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-8 flex gap-6" data-testid={`rooftop-feature-${i}`}>
                <f.icon size={36} className="text-gold shrink-0" strokeWidth={1.5} />
                <div>
                  <h3 className="font-heading text-xl text-warm mb-2">{f.title}</h3>
                  <p className="text-warm/50 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-royal to-rich">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Rooftop Menu</p>
            <h2 className="font-heading text-4xl md:text-5xl text-warm">Curated for the Night</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div {...fadeUp} className="glass-card p-8 text-center">
              <GlassWater size={32} className="text-gold mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="font-heading text-xl text-warm mb-4">Signature Cocktails</h3>
              <div className="space-y-3 text-warm/50 text-sm">
                <p>Utsav Sunset ... &#8377;449</p>
                <p>Royal Blue Martini ... &#8377;499</p>
                <p>Golden Hour Spritz ... &#8377;399</p>
                <p>Midnight Negroni ... &#8377;549</p>
              </div>
            </motion.div>
            <motion.div {...fadeUp} className="glass-card p-8 text-center">
              <Sparkles size={32} className="text-gold mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="font-heading text-xl text-warm mb-4">Small Plates</h3>
              <div className="space-y-3 text-warm/50 text-sm">
                <p>Truffle Fries ... &#8377;349</p>
                <p>Grilled Shrimp Skewers ... &#8377;449</p>
                <p>Bruschetta Trio ... &#8377;299</p>
                <p>Mezze Platter ... &#8377;399</p>
              </div>
            </motion.div>
            <motion.div {...fadeUp} className="glass-card p-8 text-center">
              <Music size={32} className="text-gold mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="font-heading text-xl text-warm mb-4">Live Schedule</h3>
              <div className="space-y-3 text-warm/50 text-sm">
                <p>Thu -- Jazz Evening</p>
                <p>Fri -- Live Band Night</p>
                <p>Sat -- DJ & Dance</p>
                <p>Sun -- Acoustic Sessions</p>
              </div>
            </motion.div>
          </div>
          <div className="text-center mt-12">
            <Link to="/dining" data-testid="rooftop-full-menu-link" className="border border-gold text-gold px-8 py-3 text-xs uppercase tracking-[0.25em] hover:bg-gold hover:text-rich transition-all duration-300 inline-block">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 md:py-32 bg-rich">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Gallery</p>
            <h2 className="font-heading text-4xl md:text-5xl text-warm">Glimpses of the Night</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`${img.span} overflow-hidden group`}
              >
                <img src={img.url} alt={img.alt} className="w-full h-full min-h-[200px] object-cover img-hover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-royal text-center">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div {...fadeUp}>
            <h2 className="font-heading text-4xl text-warm mb-4">Book a Private Event</h2>
            <p className="text-warm/50 mb-8">Reserve our exclusive rooftop for birthdays, proposals, or intimate celebrations.</p>
            <Link to="/events" data-testid="rooftop-event-cta" className="bg-gold text-rich px-10 py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-gold-hover transition-all inline-block">
              Plan Your Event
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
