import { motion } from "framer-motion";
import { Award, Heart, Shield, Users } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const values = [
  { icon: Heart, title: "Warmth", desc: "Every guest is family. We create an atmosphere where you feel truly welcomed and cherished." },
  { icon: Award, title: "Excellence", desc: "From the smallest detail to the grandest gesture, we pursue perfection in everything we do." },
  { icon: Shield, title: "Trust", desc: "Your comfort and safety are our highest priority. We deliver on every promise we make." },
  { icon: Users, title: "Community", desc: "We believe in building lasting relationships with our guests, partners, and team members." },
];

const team = [
  { name: "Arjun Malhotra", role: "General Manager", desc: "20+ years in luxury hospitality across India and Southeast Asia." },
  { name: "Chef Meera Nair", role: "Executive Chef", desc: "Award-winning chef specializing in modern Indian and fusion cuisine." },
  { name: "Rohan Kapoor", role: "Head Mixologist", desc: "Craft cocktail artist featured in leading food & beverage publications." },
  { name: "Priya Desai", role: "Events Director", desc: "Expert in curating bespoke celebrations and unforgettable experiences." },
];

export default function AboutPage() {
  return (
    <main data-testid="about-page">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1758714919725-d2740fc99f14" alt="Hotel Lobby" className="w-full h-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Our Story</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-heading text-5xl md:text-7xl text-warm">About <span className="italic text-gold">Utsav</span></motion.h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-32 bg-rich relative noise-overlay">
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp}>
              <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Since 2014</p>
              <h2 className="font-heading text-4xl md:text-5xl text-warm mb-6">A Legacy of Celebration</h2>
              <p className="text-warm/60 leading-relaxed mb-4">
                Utsav -- meaning "celebration" in Hindi -- was founded with a singular vision:
                to create a space where luxury and joy coexist. What began as a boutique hotel
                has blossomed into one of the city's most beloved destinations for accommodation,
                dining, and unforgettable events.
              </p>
              <p className="text-warm/60 leading-relaxed mb-4">
                Our rooftop lounge, perched above the city skyline, has become iconic -- a place
                where sunset cocktails turn into starlit conversations, and every evening feels
                like a celebration worth remembering.
              </p>
              <p className="text-warm/60 leading-relaxed">
                Over a decade later, our commitment remains the same: to treat every guest as
                the guest of honour at our celebration.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img src="https://images.unsplash.com/photo-1588419651107-bb8e27af6ff5" alt="Utsav ambiance" className="w-full h-[500px] object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-royal to-rich">
        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
          <motion.div {...fadeUp}>
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Our Purpose</p>
            <h2 className="font-heading text-4xl md:text-5xl text-warm mb-12">Mission & Vision</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div {...fadeUp} className="glass-card p-10 text-left">
              <h3 className="font-heading text-2xl text-gold mb-4">Our Mission</h3>
              <p className="text-warm/60 leading-relaxed">
                To redefine boutique hospitality by blending the warmth of Indian culture with
                contemporary luxury, creating spaces where every moment is a celebration and
                every guest feels like royalty.
              </p>
            </motion.div>
            <motion.div {...fadeUp} className="glass-card p-10 text-left">
              <h3 className="font-heading text-2xl text-gold mb-4">Our Vision</h3>
              <p className="text-warm/60 leading-relaxed">
                To become India's most cherished boutique hotel brand -- known not just for our
                rooms and rooftop, but for the memories we help create and the celebrations
                we bring to life.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-32 bg-rich relative noise-overlay">
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">What Drives Us</p>
            <h2 className="font-heading text-4xl md:text-5xl text-warm">Our Values</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 text-center"
                data-testid={`value-${v.title.toLowerCase()}`}
              >
                <v.icon size={32} className="text-gold mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="font-heading text-xl text-warm mb-3">{v.title}</h3>
                <p className="text-warm/50 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-32 bg-royal">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">The People Behind Utsav</p>
            <h2 className="font-heading text-4xl md:text-5xl text-warm">Our Team</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8"
                data-testid={`team-member-${i}`}
              >
                <div className="w-16 h-16 bg-gold/20 border border-gold/30 flex items-center justify-center mb-4">
                  <span className="font-heading text-2xl text-gold">{t.name.charAt(0)}</span>
                </div>
                <h3 className="font-heading text-lg text-warm mb-1">{t.name}</h3>
                <p className="text-gold text-xs uppercase tracking-widest mb-3">{t.role}</p>
                <p className="text-warm/50 text-sm leading-relaxed">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
