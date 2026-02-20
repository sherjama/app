import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Wifi, Wind, Tv, Coffee, Bath, Eye, Users, ChevronRight, CalendarIcon, X } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { format } from "date-fns";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const amenityIcons = {
  "Free WiFi": Wifi, "Air Conditioning": Wind, "Smart TV": Tv,
  "Room Service": Coffee, "Rain Shower": Bath, "City View": Eye,
};

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [form, setForm] = useState({ guest_name: "", guest_email: "", guest_phone: "", guests: 1, special_requests: "" });
  const [loading, setLoading] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);

  useEffect(() => {
    axios.get(`${API}/rooms`).then(r => setRooms(r.data)).catch(() => toast.error("Failed to load rooms"));
  }, []);

  const openBooking = (room) => {
    setSelectedRoom(room);
    setBookingOpen(true);
    setCheckIn(null);
    setCheckOut(null);
    setForm({ guest_name: "", guest_email: "", guest_phone: "", guests: 1, special_requests: "" });
    setBookingResult(null);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!checkIn || !checkOut) { toast.error("Please select check-in and check-out dates"); return; }
    setLoading(true);
    try {
      const res = await axios.post(`${API}/bookings`, {
        room_id: selectedRoom.id,
        guest_name: form.guest_name,
        guest_email: form.guest_email,
        guest_phone: form.guest_phone,
        check_in: format(checkIn, "yyyy-MM-dd"),
        check_out: format(checkOut, "yyyy-MM-dd"),
        guests: form.guests,
        special_requests: form.special_requests,
      });
      setBookingResult(res.data);
      toast.success("Booking created successfully!");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Booking failed");
    } finally { setLoading(false); }
  };

  const nights = checkIn && checkOut ? Math.max(0, Math.ceil((checkOut - checkIn) / 86400000)) : 0;

  return (
    <main data-testid="rooms-page">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/18285947/pexels-photo-18285947.jpeg" alt="Luxury Suite" className="w-full h-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Accommodations</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-heading text-5xl md:text-7xl text-warm">Rooms & Suites</motion.h1>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-20 md:py-32 bg-rich">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Choose Your Stay</p>
            <h2 className="font-heading text-4xl md:text-5xl text-warm">Our Accommodations</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {rooms.map((room, i) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass-card group overflow-hidden"
                data-testid={`room-card-${room.category}`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={room.images?.[0]} alt={room.name} className="w-full h-full object-cover img-hover" />
                  <div className="absolute top-4 right-4 bg-gold text-rich px-3 py-1 text-xs uppercase tracking-wider font-medium">
                    {room.category}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="font-heading text-2xl text-warm mb-2">{room.name}</h3>
                  <p className="text-warm/50 text-sm leading-relaxed mb-4 line-clamp-2">{room.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {room.amenities?.slice(0, 5).map((a) => {
                      const Icon = amenityIcons[a];
                      return (
                        <span key={a} className="flex items-center gap-1.5 text-warm/40 text-xs">
                          {Icon && <Icon size={12} className="text-gold" />}
                          {a}
                        </span>
                      );
                    })}
                    {room.amenities?.length > 5 && <span className="text-gold text-xs">+{room.amenities.length - 5} more</span>}
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="text-gold font-heading text-3xl">&#8377;{room.price_per_night?.toLocaleString()}</span>
                      <span className="text-warm/40 text-xs ml-1">/ night</span>
                    </div>
                    <div className="flex items-center gap-1 text-warm/40 text-xs">
                      <Users size={12} /> Up to {room.max_guests}
                    </div>
                  </div>
                  <button
                    onClick={() => openBooking(room)}
                    data-testid={`book-room-${room.category}`}
                    className="w-full mt-6 bg-gold text-rich py-3 text-xs uppercase tracking-[0.25em] font-medium hover:bg-gold-hover transition-all"
                  >
                    Book Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Dialog */}
      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent className="bg-royal border-gold/20 text-warm max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-heading text-2xl text-gold">
              {bookingResult ? "Booking Confirmed" : `Book ${selectedRoom?.name}`}
            </DialogTitle>
          </DialogHeader>

          {bookingResult ? (
            <div className="space-y-4" data-testid="booking-confirmation">
              <div className="glass-card p-6 space-y-3">
                <p className="text-sm"><span className="text-gold">Booking ID:</span> {bookingResult.id}</p>
                <p className="text-sm"><span className="text-gold">Room:</span> {bookingResult.room_name}</p>
                <p className="text-sm"><span className="text-gold">Check-in:</span> {bookingResult.check_in}</p>
                <p className="text-sm"><span className="text-gold">Check-out:</span> {bookingResult.check_out}</p>
                <p className="text-sm"><span className="text-gold">Nights:</span> {bookingResult.nights}</p>
                <p className="text-sm"><span className="text-gold">Total:</span> &#8377;{bookingResult.total_amount?.toLocaleString()}</p>
                <p className="text-sm"><span className="text-gold">Status:</span> {bookingResult.status}</p>
              </div>
              <p className="text-warm/50 text-xs">Our team will contact you shortly to confirm your booking.</p>
              <Button onClick={() => setBookingOpen(false)} data-testid="close-booking-btn" className="w-full bg-gold text-rich hover:bg-gold-hover rounded-none">
                Close
              </Button>
            </div>
          ) : (
            <form onSubmit={handleBooking} className="space-y-4" data-testid="booking-form">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Check-in</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" data-testid="checkin-date-picker" className="w-full mt-1 justify-start text-left bg-transparent border-warm/20 text-warm hover:bg-warm/5 rounded-none">
                        <CalendarIcon className="mr-2 h-4 w-4 text-gold" />
                        {checkIn ? format(checkIn, "MMM dd") : "Select"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-royal border-gold/20">
                      <Calendar mode="single" selected={checkIn} onSelect={setCheckIn} disabled={(d) => d < new Date()} className="text-warm" />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Check-out</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" data-testid="checkout-date-picker" className="w-full mt-1 justify-start text-left bg-transparent border-warm/20 text-warm hover:bg-warm/5 rounded-none">
                        <CalendarIcon className="mr-2 h-4 w-4 text-gold" />
                        {checkOut ? format(checkOut, "MMM dd") : "Select"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-royal border-gold/20">
                      <Calendar mode="single" selected={checkOut} onSelect={setCheckOut} disabled={(d) => d <= (checkIn || new Date())} className="text-warm" />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {nights > 0 && selectedRoom && (
                <div className="bg-gold/10 border border-gold/20 p-3 text-center">
                  <span className="text-gold text-sm">{nights} night{nights > 1 ? "s" : ""} x &#8377;{selectedRoom.price_per_night?.toLocaleString()} = </span>
                  <span className="text-gold font-heading text-lg">&#8377;{(nights * selectedRoom.price_per_night).toLocaleString()}</span>
                </div>
              )}

              <div>
                <Label className="text-gold text-xs uppercase tracking-widest">Full Name</Label>
                <Input data-testid="booking-name-input" value={form.guest_name} onChange={e => setForm({...form, guest_name: e.target.value})} required className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Email</Label>
                  <Input type="email" data-testid="booking-email-input" value={form.guest_email} onChange={e => setForm({...form, guest_email: e.target.value})} required className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
                </div>
                <div>
                  <Label className="text-gold text-xs uppercase tracking-widest">Phone</Label>
                  <Input data-testid="booking-phone-input" value={form.guest_phone} onChange={e => setForm({...form, guest_phone: e.target.value})} required className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
                </div>
              </div>
              <div>
                <Label className="text-gold text-xs uppercase tracking-widest">Guests</Label>
                <Input type="number" min={1} max={selectedRoom?.max_guests || 5} data-testid="booking-guests-input" value={form.guests} onChange={e => setForm({...form, guests: parseInt(e.target.value)})} className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold" />
              </div>
              <div>
                <Label className="text-gold text-xs uppercase tracking-widest">Special Requests</Label>
                <Textarea data-testid="booking-requests-input" value={form.special_requests} onChange={e => setForm({...form, special_requests: e.target.value})} className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold resize-none" rows={2} />
              </div>
              <Button type="submit" disabled={loading} data-testid="submit-booking-btn" className="w-full bg-gold text-rich hover:bg-gold-hover rounded-none py-3 text-xs uppercase tracking-[0.25em]">
                {loading ? "Booking..." : "Confirm Booking"}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
