import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/GlassCard";
import { motion } from "framer-motion";
import { Shield, FileCheck, Users, Zap, ArrowRight, Leaf, Globe, Clock } from "lucide-react";

const features = [
  { icon: FileCheck, title: "Digital Applications", desc: "Submit environmental clearance applications online with real-time tracking" },
  { icon: Shield, title: "Transparent Review", desc: "Multi-level scrutiny with complete audit trail and document management" },
  { icon: Users, title: "Expert Committee", desc: "Streamlined EAC meetings with automated MoM generation" },
  { icon: Zap, title: "Fast Processing", desc: "Reduce processing time with automated workflows and notifications" },
  { icon: Leaf, title: "Eco Compliance", desc: "Ensure environmental standards with built-in compliance checks" },
  { icon: Globe, title: "Pan-India Coverage", desc: "Unified portal for all states and project categories" },
];

const stats = [
  { value: "5,000+", label: "Applications Processed" },
  { value: "98%", label: "Digital Compliance" },
  { value: "30%", label: "Faster Approvals" },
  { value: "28", label: "States Covered" },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-card rounded-none border-x-0 border-t-0">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="eAnumati" className="h-10 w-10 rounded-lg" />
            <span className="text-xl font-bold text-foreground">eAnumati</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#stats" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Impact</a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">About</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/login">Sign In</Link>
            </Button>
            <Button className="gradient-accent border-0 text-accent-foreground" asChild>
              <Link to="/register">Get Started <ArrowRight className="h-4 w-4 ml-1" /></Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-95" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan/10 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm text-primary-foreground/80">
                <Leaf className="h-4 w-4" />
                Government of India Initiative
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
                Smart Environmental<br />
                <span className="text-gradient">Clearance Portal</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/70 mb-10 max-w-2xl mx-auto">
                Streamline your environmental clearance process with India's most advanced
                digital platform. From application to approval — transparent, fast, and reliable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="gradient-accent border-0 text-accent-foreground h-14 px-8 text-lg" asChild>
                  <Link to="/register">Apply for Clearance <ArrowRight className="h-5 w-5 ml-2" /></Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10" asChild>
                  <Link to="/login">Track Application</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 100" className="w-full fill-background"><path d="M0,60 C360,100 720,0 1080,60 C1260,90 1380,70 1440,60 L1440,100 L0,100Z" /></svg>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="py-16 container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <GlassCard key={s.label} delay={i * 0.1} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-gradient">{s.value}</p>
              <p className="text-sm text-muted-foreground mt-2">{s.label}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need for <span className="text-gradient">Environmental Clearance</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive platform designed for project proponents, scrutiny teams, and regulatory authorities.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <GlassCard key={f.title} hover delay={i * 0.1}>
              <div className="p-3 rounded-xl gradient-accent w-fit mb-4">
                <f.icon className="h-6 w-6 text-accent-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-16">
            How It Works
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Register", desc: "Create your account and select your role" },
              { step: "02", title: "Apply", desc: "Submit your application with required documents" },
              { step: "03", title: "Review", desc: "Expert committee reviews your application" },
              { step: "04", title: "Clearance", desc: "Receive your environmental clearance certificate" },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full gradient-accent mx-auto mb-4 flex items-center justify-center text-accent-foreground font-bold text-xl">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-primary-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-primary-foreground/60">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            About <span className="text-gradient">eAnumati</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            eAnumati is a smart environmental clearance portal developed to digitize and streamline the
            process of obtaining environmental clearances in India. Built with modern technology and designed
            for transparency, it serves project proponents, scrutiny teams, meeting committees, and administrators.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            Ministry of Environment, Forest and Climate Change
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="eAnumati" className="h-8 w-8 rounded-lg" />
            <span className="font-semibold text-foreground">eAnumati</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 eAnumati — Smart Environmental Clearance Portal. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
