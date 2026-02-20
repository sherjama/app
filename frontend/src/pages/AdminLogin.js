import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${API}/admin/login`, form);
      localStorage.setItem("admin_token", res.data.token);
      localStorage.setItem("admin_name", res.data.name);
      toast.success("Welcome back!");
      navigate("/admin/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Login failed");
    } finally { setLoading(false); }
  };

  return (
    <main data-testid="admin-login-page" className="min-h-screen bg-rich flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6">
            <Lock size={24} className="text-gold" />
          </div>
          <h1 className="font-heading text-3xl text-warm mb-2">Admin Portal</h1>
          <p className="text-warm/40 text-sm">Utsav Hotel Management</p>
        </div>

        <form onSubmit={handleLogin} className="glass-card p-8 space-y-6" data-testid="admin-login-form">
          <div>
            <Label className="text-gold text-xs uppercase tracking-widest">Email</Label>
            <Input
              type="email"
              data-testid="admin-email-input"
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              required
              className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold"
              placeholder="admin@utsav.com"
            />
          </div>
          <div>
            <Label className="text-gold text-xs uppercase tracking-widest">Password</Label>
            <Input
              type="password"
              data-testid="admin-password-input"
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
              required
              className="mt-1 bg-transparent border-warm/20 text-warm rounded-none focus:border-gold"
              placeholder="Enter password"
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            data-testid="admin-login-submit-btn"
            className="w-full bg-gold text-rich hover:bg-gold-hover rounded-none py-3 text-xs uppercase tracking-[0.25em]"
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <p className="text-center mt-6 text-warm/30 text-xs">
          <a href="/" className="hover:text-gold transition-colors">Back to website</a>
        </p>
      </motion.div>
    </main>
  );
}
