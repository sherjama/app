import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { LayoutDashboard, BedDouble, CalendarCheck, UtensilsCrossed, PartyPopper, MessageSquare, LogOut, Plus, Trash2, Edit, ChevronDown } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

function getHeaders() {
  return { Authorization: `Bearer ${localStorage.getItem("admin_token")}` };
}

const statusColors = {
  pending: "bg-yellow-600/20 text-yellow-400 border-yellow-600/30",
  confirmed: "bg-green-600/20 text-green-400 border-green-600/30",
  cancelled: "bg-red-600/20 text-red-400 border-red-600/30",
  new: "bg-blue-600/20 text-blue-400 border-blue-600/30",
  read: "bg-warm/10 text-warm/50 border-warm/20",
  paid: "bg-green-600/20 text-green-400 border-green-600/30",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [events, setEvents] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [roomDialogOpen, setRoomDialogOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [roomForm, setRoomForm] = useState({ name: "", category: "deluxe", description: "", price_per_night: 0, amenities: "", images: "", max_guests: 2 });

  const fetchData = useCallback(async () => {
    try {
      const headers = { headers: getHeaders() };
      const [s, r, b, res, ev, c] = await Promise.all([
        axios.get(`${API}/admin/dashboard`, headers),
        axios.get(`${API}/admin/rooms`, headers),
        axios.get(`${API}/admin/bookings`, headers),
        axios.get(`${API}/admin/reservations`, headers),
        axios.get(`${API}/admin/events`, headers),
        axios.get(`${API}/admin/contacts`, headers),
      ]);
      setStats(s.data);
      setRooms(r.data);
      setBookings(b.data);
      setReservations(res.data);
      setEvents(ev.data);
      setContacts(c.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("admin_token");
        navigate("/admin/login");
      }
    }
  }, [navigate]);

  useEffect(() => {
    if (!localStorage.getItem("admin_token")) { navigate("/admin/login"); return; }
    fetchData();
  }, [navigate, fetchData]);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_name");
    navigate("/admin/login");
  };

  const openRoomDialog = (room = null) => {
    if (room) {
      setEditingRoom(room);
      setRoomForm({
        name: room.name, category: room.category, description: room.description,
        price_per_night: room.price_per_night, amenities: room.amenities?.join(", ") || "",
        images: room.images?.join(", ") || "", max_guests: room.max_guests,
      });
    } else {
      setEditingRoom(null);
      setRoomForm({ name: "", category: "deluxe", description: "", price_per_night: 0, amenities: "", images: "", max_guests: 2 });
    }
    setRoomDialogOpen(true);
  };

  const saveRoom = async () => {
    const data = {
      ...roomForm,
      amenities: roomForm.amenities.split(",").map(s => s.trim()).filter(Boolean),
      images: roomForm.images.split(",").map(s => s.trim()).filter(Boolean),
    };
    try {
      if (editingRoom) {
        await axios.put(`${API}/admin/rooms/${editingRoom.id}`, data, { headers: getHeaders() });
        toast.success("Room updated");
      } else {
        await axios.post(`${API}/admin/rooms`, { ...data, available: true }, { headers: getHeaders() });
        toast.success("Room created");
      }
      setRoomDialogOpen(false);
      fetchData();
    } catch (err) { toast.error(err.response?.data?.detail || "Failed to save room"); }
  };

  const deleteRoom = async (roomId) => {
    try {
      await axios.delete(`${API}/admin/rooms/${roomId}`, { headers: getHeaders() });
      toast.success("Room deleted");
      fetchData();
    } catch { toast.error("Failed to delete room"); }
  };

  const updateBookingStatus = async (bookingId, status) => {
    try {
      await axios.put(`${API}/admin/bookings/${bookingId}`, { status }, { headers: getHeaders() });
      toast.success("Booking updated");
      fetchData();
    } catch { toast.error("Failed to update"); }
  };

  const updateReservationStatus = async (resId, status) => {
    try {
      await axios.put(`${API}/admin/reservations/${resId}`, { status }, { headers: getHeaders() });
      toast.success("Reservation updated");
      fetchData();
    } catch { toast.error("Failed to update"); }
  };

  const updateContactStatus = async (contactId, status) => {
    try {
      await axios.put(`${API}/admin/contacts/${contactId}`, { status }, { headers: getHeaders() });
      toast.success("Contact updated");
      fetchData();
    } catch { toast.error("Failed to update"); }
  };

  return (
    <main data-testid="admin-dashboard" className="min-h-screen bg-rich">
      {/* Header */}
      <header className="bg-royal/80 backdrop-blur-md border-b border-gold/10 px-6 md:px-12 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <span className="font-heading text-xl text-gold">UTSAV</span>
          <span className="text-warm/30 text-xs uppercase tracking-widest">Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-warm/50 text-sm hidden md:block">{localStorage.getItem("admin_name")}</span>
          <Button onClick={handleLogout} variant="ghost" size="sm" data-testid="admin-logout-btn" className="text-warm/50 hover:text-gold">
            <LogOut size={16} className="mr-2" /> Logout
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="bg-royal/50 border border-gold/20 rounded-none mb-8 h-auto flex-wrap" data-testid="admin-tabs">
            {[
              { v: "overview", icon: LayoutDashboard, l: "Dashboard" },
              { v: "rooms", icon: BedDouble, l: "Rooms" },
              { v: "bookings", icon: CalendarCheck, l: "Bookings" },
              { v: "reservations", icon: UtensilsCrossed, l: "Reservations" },
              { v: "events", icon: PartyPopper, l: "Events" },
              { v: "contacts", icon: MessageSquare, l: "Contacts" },
            ].map(t => (
              <TabsTrigger key={t.v} value={t.v} data-testid={`admin-tab-${t.v}`} className="rounded-none py-3 px-4 text-xs uppercase tracking-widest text-warm/50 data-[state=active]:bg-gold data-[state=active]:text-rich gap-2">
                <t.icon size={14} /> {t.l}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview">
            {stats && (
              <div className="space-y-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Total Rooms", val: stats.total_rooms },
                    { label: "Total Bookings", val: stats.total_bookings },
                    { label: "Pending Bookings", val: stats.pending_bookings },
                    { label: "Revenue", val: `Rs.${stats.total_revenue?.toLocaleString()}` },
                    { label: "Reservations", val: stats.total_reservations },
                    { label: "Event Inquiries", val: stats.total_events },
                    { label: "New Messages", val: stats.new_contacts },
                    { label: "Subscribers", val: stats.total_newsletter },
                  ].map((s, i) => (
                    <div key={i} className="glass-card p-6" data-testid={`stat-${s.label.toLowerCase().replace(/\s/g, '-')}`}>
                      <p className="text-warm/40 text-xs uppercase tracking-widest mb-2">{s.label}</p>
                      <p className="font-heading text-3xl text-gold">{s.val}</p>
                    </div>
                  ))}
                </div>
                {stats.recent_bookings?.length > 0 && (
                  <div>
                    <h3 className="font-heading text-xl text-warm mb-4">Recent Bookings</h3>
                    <div className="border border-gold/20 overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow className="border-gold/10 hover:bg-transparent">
                            <TableHead className="text-gold text-xs uppercase">Guest</TableHead>
                            <TableHead className="text-gold text-xs uppercase">Room</TableHead>
                            <TableHead className="text-gold text-xs uppercase">Dates</TableHead>
                            <TableHead className="text-gold text-xs uppercase">Amount</TableHead>
                            <TableHead className="text-gold text-xs uppercase">Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {stats.recent_bookings.map(b => (
                            <TableRow key={b.id} className="border-gold/10">
                              <TableCell className="text-warm text-sm">{b.guest_name}</TableCell>
                              <TableCell className="text-warm/60 text-sm">{b.room_name}</TableCell>
                              <TableCell className="text-warm/60 text-sm">{b.check_in} to {b.check_out}</TableCell>
                              <TableCell className="text-warm text-sm">Rs.{b.total_amount?.toLocaleString()}</TableCell>
                              <TableCell><Badge className={`${statusColors[b.status] || ''} rounded-none text-xs`}>{b.status}</Badge></TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* Rooms */}
          <TabsContent value="rooms">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-heading text-xl text-warm">Manage Rooms</h3>
              <Button onClick={() => openRoomDialog()} data-testid="add-room-btn" className="bg-gold text-rich hover:bg-gold-hover rounded-none text-xs uppercase tracking-widest">
                <Plus size={14} className="mr-2" /> Add Room
              </Button>
            </div>
            <div className="border border-gold/20 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-gold/10 hover:bg-transparent">
                    <TableHead className="text-gold text-xs uppercase">Name</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Category</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Price</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Guests</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rooms.map(room => (
                    <TableRow key={room.id} className="border-gold/10">
                      <TableCell className="text-warm text-sm">{room.name}</TableCell>
                      <TableCell><Badge className="bg-gold/10 text-gold border-gold/30 rounded-none text-xs">{room.category}</Badge></TableCell>
                      <TableCell className="text-warm text-sm">Rs.{room.price_per_night?.toLocaleString()}</TableCell>
                      <TableCell className="text-warm/60 text-sm">{room.max_guests}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" onClick={() => openRoomDialog(room)} data-testid={`edit-room-${room.id}`} className="text-gold hover:text-gold-hover p-1 h-auto">
                            <Edit size={14} />
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => deleteRoom(room.id)} data-testid={`delete-room-${room.id}`} className="text-red-400 hover:text-red-300 p-1 h-auto">
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Bookings */}
          <TabsContent value="bookings">
            <h3 className="font-heading text-xl text-warm mb-6">Bookings</h3>
            <div className="border border-gold/20 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gold/10 hover:bg-transparent">
                    <TableHead className="text-gold text-xs uppercase">Guest</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Room</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Check-in</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Check-out</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Amount</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Status</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.map(b => (
                    <TableRow key={b.id} className="border-gold/10">
                      <TableCell className="text-warm text-sm">{b.guest_name}<br/><span className="text-warm/40 text-xs">{b.guest_email}</span></TableCell>
                      <TableCell className="text-warm/60 text-sm">{b.room_name}</TableCell>
                      <TableCell className="text-warm/60 text-sm">{b.check_in}</TableCell>
                      <TableCell className="text-warm/60 text-sm">{b.check_out}</TableCell>
                      <TableCell className="text-warm text-sm">Rs.{b.total_amount?.toLocaleString()}</TableCell>
                      <TableCell><Badge className={`${statusColors[b.status] || ''} rounded-none text-xs`}>{b.status}</Badge></TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" data-testid={`booking-action-${b.id}`} className="text-warm/50 h-auto p-1">
                              <ChevronDown size={14} />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className="bg-royal border-gold/20 text-warm">
                            <DropdownMenuItem onClick={() => updateBookingStatus(b.id, "confirmed")} className="text-green-400 focus:text-green-400">Confirm</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updateBookingStatus(b.id, "cancelled")} className="text-red-400 focus:text-red-400">Cancel</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                  {bookings.length === 0 && <TableRow><TableCell colSpan={7} className="text-center text-warm/30 py-8">No bookings yet</TableCell></TableRow>}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Reservations */}
          <TabsContent value="reservations">
            <h3 className="font-heading text-xl text-warm mb-6">Table Reservations</h3>
            <div className="border border-gold/20 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gold/10 hover:bg-transparent">
                    <TableHead className="text-gold text-xs uppercase">Name</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Date</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Time</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Guests</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Status</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reservations.map(r => (
                    <TableRow key={r.id} className="border-gold/10">
                      <TableCell className="text-warm text-sm">{r.name}<br/><span className="text-warm/40 text-xs">{r.phone}</span></TableCell>
                      <TableCell className="text-warm/60 text-sm">{r.date}</TableCell>
                      <TableCell className="text-warm/60 text-sm">{r.time}</TableCell>
                      <TableCell className="text-warm/60 text-sm">{r.guests}</TableCell>
                      <TableCell><Badge className={`${statusColors[r.status] || ''} rounded-none text-xs`}>{r.status}</Badge></TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="text-warm/50 h-auto p-1"><ChevronDown size={14} /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className="bg-royal border-gold/20 text-warm">
                            <DropdownMenuItem onClick={() => updateReservationStatus(r.id, "confirmed")} className="text-green-400 focus:text-green-400">Confirm</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updateReservationStatus(r.id, "cancelled")} className="text-red-400 focus:text-red-400">Cancel</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                  {reservations.length === 0 && <TableRow><TableCell colSpan={6} className="text-center text-warm/30 py-8">No reservations yet</TableCell></TableRow>}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Events */}
          <TabsContent value="events">
            <h3 className="font-heading text-xl text-warm mb-6">Event Inquiries</h3>
            <div className="border border-gold/20 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gold/10 hover:bg-transparent">
                    <TableHead className="text-gold text-xs uppercase">Name</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Type</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Date</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Guests</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Message</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {events.map(ev => (
                    <TableRow key={ev.id} className="border-gold/10">
                      <TableCell className="text-warm text-sm">{ev.name}<br/><span className="text-warm/40 text-xs">{ev.email}</span></TableCell>
                      <TableCell><Badge className="bg-gold/10 text-gold border-gold/30 rounded-none text-xs">{ev.event_type}</Badge></TableCell>
                      <TableCell className="text-warm/60 text-sm">{ev.preferred_date}</TableCell>
                      <TableCell className="text-warm/60 text-sm">{ev.estimated_guests}</TableCell>
                      <TableCell className="text-warm/40 text-xs max-w-[200px] truncate">{ev.message}</TableCell>
                      <TableCell><Badge className={`${statusColors[ev.status] || ''} rounded-none text-xs`}>{ev.status}</Badge></TableCell>
                    </TableRow>
                  ))}
                  {events.length === 0 && <TableRow><TableCell colSpan={6} className="text-center text-warm/30 py-8">No event inquiries yet</TableCell></TableRow>}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Contacts */}
          <TabsContent value="contacts">
            <h3 className="font-heading text-xl text-warm mb-6">Contact Messages</h3>
            <div className="border border-gold/20 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gold/10 hover:bg-transparent">
                    <TableHead className="text-gold text-xs uppercase">Name</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Email</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Phone</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Message</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Status</TableHead>
                    <TableHead className="text-gold text-xs uppercase">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {contacts.map(c => (
                    <TableRow key={c.id} className="border-gold/10">
                      <TableCell className="text-warm text-sm">{c.name}</TableCell>
                      <TableCell className="text-warm/60 text-sm">{c.email}</TableCell>
                      <TableCell className="text-warm/60 text-sm">{c.phone}</TableCell>
                      <TableCell className="text-warm/40 text-xs max-w-[250px] truncate">{c.message}</TableCell>
                      <TableCell><Badge className={`${statusColors[c.status] || ''} rounded-none text-xs`}>{c.status}</Badge></TableCell>
                      <TableCell>
                        {c.status === "new" && (
                          <Button size="sm" variant="ghost" onClick={() => updateContactStatus(c.id, "read")} className="text-gold hover:text-gold-hover text-xs h-auto p-1">Mark Read</Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                  {contacts.length === 0 && <TableRow><TableCell colSpan={6} className="text-center text-warm/30 py-8">No messages yet</TableCell></TableRow>}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Room Dialog */}
      <Dialog open={roomDialogOpen} onOpenChange={setRoomDialogOpen}>
        <DialogContent className="bg-royal border-gold/20 text-warm max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl text-gold">{editingRoom ? "Edit Room" : "Add Room"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-gold text-xs uppercase tracking-widest">Room Name</Label>
              <Input data-testid="room-name-input" value={roomForm.name} onChange={e => setRoomForm({...roomForm, name: e.target.value})} className="mt-1 bg-transparent border-warm/20 text-warm rounded-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-gold text-xs uppercase tracking-widest">Category</Label>
                <Select value={roomForm.category} onValueChange={v => setRoomForm({...roomForm, category: v})}>
                  <SelectTrigger data-testid="room-category-select" className="mt-1 bg-transparent border-warm/20 text-warm rounded-none">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-royal border-gold/20 text-warm">
                    <SelectItem value="deluxe">Deluxe</SelectItem>
                    <SelectItem value="executive">Executive</SelectItem>
                    <SelectItem value="family">Family</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-gold text-xs uppercase tracking-widest">Price/Night (Rs.)</Label>
                <Input type="number" data-testid="room-price-input" value={roomForm.price_per_night} onChange={e => setRoomForm({...roomForm, price_per_night: parseInt(e.target.value)})} className="mt-1 bg-transparent border-warm/20 text-warm rounded-none" />
              </div>
            </div>
            <div>
              <Label className="text-gold text-xs uppercase tracking-widest">Description</Label>
              <Textarea data-testid="room-description-input" value={roomForm.description} onChange={e => setRoomForm({...roomForm, description: e.target.value})} className="mt-1 bg-transparent border-warm/20 text-warm rounded-none resize-none" rows={3} />
            </div>
            <div>
              <Label className="text-gold text-xs uppercase tracking-widest">Max Guests</Label>
              <Input type="number" min={1} data-testid="room-guests-input" value={roomForm.max_guests} onChange={e => setRoomForm({...roomForm, max_guests: parseInt(e.target.value)})} className="mt-1 bg-transparent border-warm/20 text-warm rounded-none" />
            </div>
            <div>
              <Label className="text-gold text-xs uppercase tracking-widest">Amenities (comma separated)</Label>
              <Input data-testid="room-amenities-input" value={roomForm.amenities} onChange={e => setRoomForm({...roomForm, amenities: e.target.value})} className="mt-1 bg-transparent border-warm/20 text-warm rounded-none" placeholder="WiFi, AC, Smart TV" />
            </div>
            <div>
              <Label className="text-gold text-xs uppercase tracking-widest">Image URLs (comma separated)</Label>
              <Input data-testid="room-images-input" value={roomForm.images} onChange={e => setRoomForm({...roomForm, images: e.target.value})} className="mt-1 bg-transparent border-warm/20 text-warm rounded-none" />
            </div>
            <Button onClick={saveRoom} data-testid="save-room-btn" className="w-full bg-gold text-rich hover:bg-gold-hover rounded-none py-3 text-xs uppercase tracking-[0.25em]">
              {editingRoom ? "Update Room" : "Create Room"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
