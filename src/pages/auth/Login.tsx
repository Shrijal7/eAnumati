import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlassCard } from "@/components/shared/GlassCard";
import { useAuth } from "@/hooks/useAuth";
import type { AppRole } from "@/lib/mockData";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Shield } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"email" | "otp">("email");
  const [role, setRole] = useState<AppRole>("proponent");
  const { login } = useAuth();
  const navigate = useNavigate();

  const roles: { value: AppRole; label: string }[] = [
    { value: "proponent", label: "Project Proponent" },
    { value: "scrutiny", label: "Scrutiny Team" },
    { value: "mom", label: "MoM Team" },
    { value: "admin", label: "Admin" },
  ];

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setStep("otp");
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, role);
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
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 mb-6">
            <img src="/logo.png" alt="eAnumati" className="h-12 w-12 rounded-xl" />
            <span className="text-2xl font-bold text-primary-foreground">eAnumati</span>
          </Link>
          <h1 className="text-2xl font-bold text-primary-foreground">Welcome Back</h1>
          <p className="text-primary-foreground/60 mt-1">Sign in with your email</p>
        </div>

        <GlassCard className="bg-card/95 backdrop-blur-xl">
          {step === "email" ? (
            <form onSubmit={handleSendOtp} className="space-y-5">
              <div>
                <Label className="text-foreground">Email Address</Label>
                <div className="relative mt-1.5">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div>
                <Label className="text-foreground">Login as</Label>
                <div className="grid grid-cols-2 gap-2 mt-1.5">
                  {roles.map(r => (
                    <button
                      type="button"
                      key={r.value}
                      onClick={() => setRole(r.value)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                        role === r.value
                          ? "gradient-accent text-accent-foreground border-transparent"
                          : "border-border text-muted-foreground hover:border-accent"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
              <Button type="submit" className="w-full gradient-accent border-0 text-accent-foreground h-11">
                Send OTP <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-5">
              <div className="text-center">
                <Shield className="h-12 w-12 mx-auto text-accent mb-3" />
                <p className="text-sm text-muted-foreground">OTP sent to <strong>{email}</strong></p>
              </div>
              <div>
                <Label className="text-foreground">Enter OTP</Label>
                <Input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="text-center text-lg tracking-widest mt-1.5"
                  maxLength={6}
                />
              </div>
              <Button type="submit" className="w-full gradient-accent border-0 text-accent-foreground h-11">
                Verify & Login
              </Button>
              <button type="button" onClick={() => setStep("email")} className="w-full text-sm text-muted-foreground hover:text-foreground">
                ← Change email
              </button>
            </form>
          )}
          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="text-accent font-medium hover:underline">Register</Link>
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
}
