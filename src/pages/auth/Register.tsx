import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlassCard } from "@/components/shared/GlassCard";
import { useAuth } from "@/hooks/useAuth";
import type { AppRole } from "@/lib/mockData";
import { motion } from "framer-motion";
import { User, Mail, Building, ArrowRight } from "lucide-react";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [role, setRole] = useState<AppRole>("proponent");
  const { register } = useAuth();
  const navigate = useNavigate();

  const roles: { value: AppRole; label: string; desc: string }[] = [
    { value: "proponent", label: "Project Proponent", desc: "Submit clearance applications" },
    { value: "scrutiny", label: "Scrutiny Team", desc: "Review and evaluate applications" },
    { value: "mom", label: "MoM Team", desc: "Manage meetings & minutes" },
    { value: "admin", label: "Admin", desc: "System administration" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register(name, email, org, role);
    const paths: Record<AppRole, string> = {
      proponent: "/proponent",
      scrutiny: "/scrutiny",
      mom: "/mom",
      admin: "/admin",
    };
    navigate(paths[role]);
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-20 w-96 h-96 bg-cyan/5 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg relative z-10"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 mb-6">
            <img src="/logo.png" alt="eAnumati" className="h-12 w-12 rounded-xl" />
            <span className="text-2xl font-bold text-primary-foreground">eAnumati</span>
          </Link>
          <h1 className="text-2xl font-bold text-primary-foreground">Create Account</h1>
          <p className="text-primary-foreground/60 mt-1">Join the environmental clearance platform</p>
        </div>

        <GlassCard className="bg-card/95 backdrop-blur-xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label className="text-foreground">Full Name</Label>
              <div className="relative mt-1.5">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} className="pl-10" required />
              </div>
            </div>
            <div>
              <Label className="text-foreground">Email Address</Label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10" required />
              </div>
            </div>
            <div>
              <Label className="text-foreground">Organization</Label>
              <div className="relative mt-1.5">
                <Building className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Your organization name" value={org} onChange={(e) => setOrg(e.target.value)} className="pl-10" required />
              </div>
            </div>
            <div>
              <Label className="text-foreground">Select Role</Label>
              <div className="grid grid-cols-2 gap-2 mt-1.5">
                {roles.map(r => (
                  <button
                    type="button"
                    key={r.value}
                    onClick={() => setRole(r.value)}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      role === r.value
                        ? "gradient-accent text-accent-foreground border-transparent"
                        : "border-border hover:border-accent"
                    }`}
                  >
                    <p className="text-sm font-semibold">{r.label}</p>
                    <p className={`text-xs mt-0.5 ${role === r.value ? "text-accent-foreground/70" : "text-muted-foreground"}`}>{r.desc}</p>
                  </button>
                ))}
              </div>
            </div>
            <Button type="submit" className="w-full gradient-accent border-0 text-accent-foreground h-11">
              Create Account <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </form>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-accent font-medium hover:underline">Sign In</Link>
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
}
