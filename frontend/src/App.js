import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";
import HomePage from "@/pages/HomePage";
import RoomsPage from "@/pages/RoomsPage";
import RooftopPage from "@/pages/RooftopPage";
import DiningPage from "@/pages/DiningPage";
import EventsPage from "@/pages/EventsPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-rich text-warm font-body">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1E2A38',
              border: '1px solid rgba(198,167,94,0.3)',
              color: '#F8F6F2',
            },
          }}
        />
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route
            path="*"
            element={
              <>
                <Navbar />
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/rooms" element={<RoomsPage />} />
                  <Route path="/rooftop" element={<RooftopPage />} />
                  <Route path="/dining" element={<DiningPage />} />
                  <Route path="/events" element={<EventsPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                </Routes>
                <Footer />
                <WhatsAppFAB />
              </>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
