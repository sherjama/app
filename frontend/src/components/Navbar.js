import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Rooms", path: "/rooms" },
  { name: "Rooftop", path: "/rooftop" },
  { name: "Dining", path: "/dining" },
  { name: "Events", path: "/events" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <nav
      data-testid="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0A]/90 backdrop-blur-md border-b border-warm/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3" data-testid="navbar-logo">
          <span className="font-heading text-2xl text-gold tracking-tight">UTSAV</span>
          <span className="hidden sm:block text-xs text-warm/50 uppercase tracking-[0.3em] leading-tight">
            Hotel &<br />Rooftop Lounge
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              data-testid={`nav-link-${link.name.toLowerCase()}`}
              className={`text-sm uppercase tracking-[0.2em] transition-colors hover:text-gold ${
                location.pathname === link.path ? "text-gold nav-active" : "text-warm/70"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Link
            to="/rooms"
            data-testid="nav-book-now-btn"
            className="bg-gold text-rich px-8 py-3 text-xs uppercase tracking-[0.25em] font-medium hover:bg-gold-hover transition-all duration-300"
          >
            Book Now
          </Link>
        </div>

        <button
          data-testid="mobile-menu-toggle"
          className="lg:hidden text-warm p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          data-testid="mobile-menu"
          className="lg:hidden bg-[#0A0A0A]/95 backdrop-blur-md border-t border-warm/10"
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`mobile-nav-${link.name.toLowerCase()}`}
                className={`text-sm uppercase tracking-[0.2em] py-2 transition-colors ${
                  location.pathname === link.path ? "text-gold" : "text-warm/70 hover:text-gold"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/rooms"
              data-testid="mobile-book-now-btn"
              className="bg-gold text-rich px-6 py-3 text-xs uppercase tracking-[0.25em] font-medium text-center mt-4"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
