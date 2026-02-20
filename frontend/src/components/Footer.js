import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      await axios.post(`${API}/newsletter`, { email });
      toast.success("Subscribed successfully!");
      setEmail("");
    } catch {
      toast.error("Subscription failed. Try again.");
    }
  };

  return (
    <footer data-testid="main-footer" className="bg-[#0A0A0A] border-t border-gold/10 relative noise-overlay">
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="font-heading text-2xl text-gold mb-6">UTSAV</h3>
            <p className="text-warm/50 text-sm leading-relaxed mb-6">
              Experience the perfect blend of luxury accommodation and vibrant rooftop dining.
              Where every moment becomes a celebration.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" data-testid="footer-instagram" className="text-warm/40 hover:text-gold transition-colors"><Instagram size={18} /></a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" data-testid="footer-facebook" className="text-warm/40 hover:text-gold transition-colors"><Facebook size={18} /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" data-testid="footer-twitter" className="text-warm/40 hover:text-gold transition-colors"><Twitter size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-gold text-xs uppercase tracking-[0.25em] mb-6">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {[{n:"Rooms & Suites",p:"/rooms"},{n:"Rooftop Lounge",p:"/rooftop"},{n:"Fine Dining",p:"/dining"},{n:"Events",p:"/events"},{n:"About Us",p:"/about"},{n:"Contact",p:"/contact"}].map(l => (
                <Link key={l.p} to={l.p} className="text-warm/50 text-sm hover:text-gold transition-colors">{l.n}</Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-gold text-xs uppercase tracking-[0.25em] mb-6">Contact</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <span className="text-warm/50 text-sm">42 Celebration Avenue, City Center, Mumbai 400001</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-gold shrink-0" />
                <span className="text-warm/50 text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-gold shrink-0" />
                <span className="text-warm/50 text-sm">hello@utsavhotel.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-gold text-xs uppercase tracking-[0.25em] mb-6">Newsletter</h4>
            <p className="text-warm/50 text-sm mb-4">Subscribe for exclusive offers and updates.</p>
            <form onSubmit={handleNewsletter} className="flex flex-col gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                data-testid="footer-newsletter-input"
                className="bg-transparent border-b border-warm/20 focus:border-gold text-warm placeholder:text-warm/30 px-0 py-3 text-sm outline-none transition-all"
              />
              <button
                type="submit"
                data-testid="footer-newsletter-submit"
                className="bg-gold text-rich py-3 text-xs uppercase tracking-[0.25em] font-medium hover:bg-gold-hover transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-warm/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-warm/30 text-xs">&copy; {new Date().getFullYear()} Utsav Hotel Rooftop Lounge. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/admin/login" className="text-warm/30 text-xs hover:text-gold transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
