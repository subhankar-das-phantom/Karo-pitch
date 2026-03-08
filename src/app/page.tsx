"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  FileText,
  CheckCircle,
  Presentation,
  TrendingUp,
  ShoppingBag,
  Smartphone,
  Factory,
  Monitor,
  Hammer,
  MapPin,
  Rocket,
  Users,
  Building2,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

/* ─── Helpers ───────────────────────────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ─── Navbar ────────────────────────────────────────────────────────────── */

function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#030303]/80 backdrop-blur-xl border-b border-white/[0.06]">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2">
          <Rocket className="h-6 w-6 text-amber-400" />
          <span className="text-lg font-bold text-white tracking-tight">
            Karo<span className="text-amber-400">Pitch</span>
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm text-white/50 hover:text-white transition-colors">About</a>
          <a href="#how-it-works" className="text-sm text-white/50 hover:text-white transition-colors">How It Works</a>
          <a href="#categories" className="text-sm text-white/50 hover:text-white transition-colors">Who Can Apply</a>
          <a href="#investors" className="text-sm text-white/50 hover:text-white transition-colors">Investors</a>
          <a href="#startups" className="text-sm text-white/50 hover:text-white transition-colors">Startups</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#cta"
            className="px-5 py-2 text-sm font-medium rounded-full bg-amber-500 text-black hover:bg-amber-400 transition-colors"
          >
            Apply to Pitch
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white/70"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#0a0a0a] border-t border-white/[0.06] px-4 py-6 space-y-4"
        >
          <a href="#about" className="block text-sm text-white/60 hover:text-white" onClick={() => setOpen(false)}>About</a>
          <a href="#how-it-works" className="block text-sm text-white/60 hover:text-white" onClick={() => setOpen(false)}>How It Works</a>
          <a href="#categories" className="block text-sm text-white/60 hover:text-white" onClick={() => setOpen(false)}>Who Can Apply</a>
          <a href="#investors" className="block text-sm text-white/60 hover:text-white" onClick={() => setOpen(false)}>Investors</a>
          <a href="#startups" className="block text-sm text-white/60 hover:text-white" onClick={() => setOpen(false)}>Startups</a>
          <a
            href="#cta"
            className="block text-center px-5 py-2.5 text-sm font-medium rounded-full bg-amber-500 text-black"
            onClick={() => setOpen(false)}
          >
            Apply to Pitch
          </a>
        </motion.div>
      )}
    </nav>
  );
}

/* ─── Hero Section ──────────────────────────────────────────────────────── */

function HeroSection() {
  return (
    <section id="hero">
      <HeroGeometric
        badge="KaroStartup Presents"
        title1="Pitch Your Startup to"
        title2="India's Top Investors"
        description="Karo Pitch is a platform where founders from across India — especially Tier-2 and Tier-3 cities — can pitch their startups to investors and raise funding."
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#cta"
            className="px-7 py-3 rounded-full bg-amber-500 text-black font-semibold text-sm hover:bg-amber-400 transition-all hover:scale-105 flex items-center gap-2"
          >
            Apply to Pitch <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#startups"
            className="px-7 py-3 rounded-full border border-white/[0.15] text-white/80 font-medium text-sm hover:bg-white/[0.05] transition-all hover:scale-105"
          >
            Explore Startups
          </a>
        </div>
      </HeroGeometric>
    </section>
  );
}

/* ─── About Section ─────────────────────────────────────────────────────── */

function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-[#030303]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Text */}
          <div>
            <motion.span
              custom={0}
              variants={fadeUp}
              className="inline-block text-amber-400 text-sm font-semibold tracking-wider uppercase mb-4"
            >
              About Karo Pitch
            </motion.span>
            <motion.h2
              custom={1}
              variants={fadeUp}
              className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight"
            >
              Connecting Founders
              <br />
              <span className="text-white/60">With Opportunity</span>
            </motion.h2>
            <motion.p custom={2} variants={fadeUp} className="text-white/40 text-lg leading-relaxed mb-6">
              Karo Pitch connects early-stage founders with investors through curated pitch events
              and a startup discovery platform. We focus on helping founders from Bharat — from
              Tier-2 and Tier-3 cities — access the funding and mentorship they need to grow.
            </motion.p>
            <motion.p custom={3} variants={fadeUp} className="text-white/40 text-lg leading-relaxed">
              Whether you&apos;re building from Jaipur, Indore, or Coimbatore — Karo Pitch levels the
              playing field so your idea gets the attention it deserves.
            </motion.p>
          </div>

          {/* Image */}
          <motion.div custom={2} variants={fadeUp} className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/[0.08]">
              <Image
                src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80"
                alt="Startup team collaborating"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/60 to-transparent" />
            </div>
            {/* Floating stat */}
            <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-[#111] border border-white/[0.1] rounded-xl px-5 py-4 shadow-2xl">
              <p className="text-2xl font-bold text-amber-400">500+</p>
              <p className="text-xs text-white/50">Startups Pitched</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── How It Works ──────────────────────────────────────────────────────── */

const steps = [
  {
    icon: FileText,
    title: "Apply with Your Pitch Deck",
    desc: "Submit your startup details and pitch deck through our streamlined application process.",
    step: "01",
  },
  {
    icon: CheckCircle,
    title: "Get Shortlisted",
    desc: "The KaroStartup team reviews applications and selects the most promising startups.",
    step: "02",
  },
  {
    icon: Presentation,
    title: "Pitch Live to Investors",
    desc: "Present your startup to a curated panel of investors in a professional pitch event.",
    step: "03",
  },
  {
    icon: TrendingUp,
    title: "Raise Funding & Scale",
    desc: "Connect with the right investors, raise capital, and scale your business to new heights.",
    step: "04",
  },
];

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32 bg-[#050505]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="inline-block text-amber-400 text-sm font-semibold tracking-wider uppercase mb-4"
          >
            The Process
          </motion.span>
          <motion.h2
            custom={1}
            variants={fadeUp}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            How It Works
          </motion.h2>
          <motion.p custom={2} variants={fadeUp} className="text-white/40 text-lg max-w-2xl mx-auto">
            Four simple steps from application to funding
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {steps.map((s, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="relative group"
            >
              <div className="relative bg-[#0c0c0c] border border-white/[0.06] rounded-2xl p-6 md:p-8 hover:border-amber-500/30 transition-all duration-500 h-full">
                {/* Step number */}
                <span className="absolute top-4 right-4 text-5xl font-black text-white/[0.03] select-none">
                  {s.step}
                </span>
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-5">
                  <s.icon className="h-6 w-6 text-amber-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{s.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{s.desc}</p>
              </div>

              {/* Connector arrow (not on last) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                  <ArrowRight className="h-5 w-5 text-white/10" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Who Can Apply ─────────────────────────────────────────────────────── */

const categories = [
  { icon: ShoppingBag, title: "D2C Brands", desc: "Direct-to-consumer product companies" },
  { icon: Smartphone, title: "Consumer Startups", desc: "Apps and platforms for everyday users" },
  { icon: Building2, title: "MSMEs", desc: "Micro, small & medium enterprises" },
  { icon: Monitor, title: "SaaS Startups", desc: "Cloud software & productivity tools" },
  { icon: Factory, title: "Manufacturing", desc: "Modern manufacturing & supply chain" },
  { icon: MapPin, title: "Bharat-Focused", desc: "Startups solving for Tier-2/3 India" },
];

function CategoriesSection() {
  return (
    <section id="categories" className="relative py-24 md:py-32 bg-[#030303]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-16"
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="inline-block text-amber-400 text-sm font-semibold tracking-wider uppercase mb-4"
          >
            Eligibility
          </motion.span>
          <motion.h2
            custom={1}
            variants={fadeUp}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Who Can Apply
          </motion.h2>
          <motion.p custom={2} variants={fadeUp} className="text-white/40 text-lg max-w-2xl mx-auto">
            We welcome founders from a wide range of sectors building for India
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {categories.map((c, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="group bg-[#0a0a0a] border border-white/[0.06] rounded-2xl p-6 hover:border-amber-500/20 hover:bg-[#0f0f0f] transition-all duration-500"
            >
              <div className="w-11 h-11 rounded-lg bg-amber-500/10 flex items-center justify-center mb-4 group-hover:bg-amber-500/20 transition-colors">
                <c.icon className="h-5 w-5 text-amber-400" />
              </div>
              <h3 className="text-base font-semibold text-white mb-1.5">{c.title}</h3>
              <p className="text-white/40 text-sm">{c.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Investors Section ─────────────────────────────────────────────────── */

const investorNames = [
  "Sequoia Capital",
  "Accel Partners",
  "Blume Ventures",
  "Nexus Venture Partners",
  "Kalaari Capital",
  "Matrix Partners",
  "Indian Angel Network",
  "100X.VC",
];

function InvestorsSection() {
  return (
    <section id="investors" className="relative py-24 md:py-32 bg-[#050505]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="inline-block text-amber-400 text-sm font-semibold tracking-wider uppercase mb-4"
          >
            Our Network
          </motion.span>
          <motion.h2
            custom={1}
            variants={fadeUp}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Meet Investors Looking for
            <br />
            <span className="text-white/60">the Next Big Startup</span>
          </motion.h2>
          <motion.p custom={2} variants={fadeUp} className="text-white/40 text-lg max-w-2xl mx-auto">
            Top-tier venture capitalists and angel investors are actively seeking promising
            startups on Karo Pitch
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {investorNames.map((name, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              className="group bg-[#0a0a0a] border border-white/[0.06] rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:border-amber-500/20 transition-all duration-500 min-h-[120px]"
            >
              <Users className="h-8 w-8 text-white/10 group-hover:text-amber-500/30 transition-colors" />
              <span className="text-sm font-medium text-white/50 group-hover:text-white/70 transition-colors text-center">
                {name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Featured Startups (ContainerScroll) ────────────────────────────────── */

const startups = [
  {
    name: "EcoCart",
    category: "Sustainable D2C",
    desc: "Building India's leading sustainable consumer brand with eco-friendly packaging and carbon-neutral delivery.",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&q=80",
  },
  {
    name: "FarmAI",
    category: "AgriTech / AI",
    desc: "AI-powered tools helping farmers optimize crop yield, reduce waste, and increase profitability across rural India.",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&q=80",
  },
  {
    name: "BuildMate",
    category: "Construction Tech",
    desc: "A digital platform streamlining construction project management for builders and contractors across Bharat.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80",
  },
];

function FeaturedStartupsSection() {
  return (
    <section id="startups" className="relative bg-[#030303]">
      <ContainerScroll
        titleComponent={
          <div>
            <span className="inline-block text-amber-400 text-sm font-semibold tracking-wider uppercase mb-4">
              Discover
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Featured Startups
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto">
              Meet the innovative startups already pitching on Karo Pitch
            </p>
          </div>
        }
      >
        <div className="grid md:grid-cols-3 gap-4 md:gap-6 p-4 md:p-6 h-full">
          {startups.map((s, i) => (
            <div
              key={i}
              className="group relative bg-[#111] rounded-xl border border-white/[0.06] overflow-hidden hover:border-amber-500/20 transition-all duration-500 flex flex-col"
            >
              <div className="relative h-32 md:h-40 overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent" />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <span className="text-[10px] md:text-xs uppercase tracking-wider text-amber-400/80 font-medium mb-1">
                  {s.category}
                </span>
                <h3 className="text-sm md:text-base font-semibold text-white mb-1.5">{s.name}</h3>
                <p className="text-white/40 text-xs md:text-sm leading-relaxed flex-1">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </ContainerScroll>
    </section>
  );
}

/* ─── About KaroStartup ────────────────────────────────────────────────── */

function AboutKaroStartup() {
  return (
    <section className="relative py-24 md:py-32 bg-[#050505]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="inline-block text-amber-400 text-sm font-semibold tracking-wider uppercase mb-4"
          >
            Our Parent Platform
          </motion.span>
          <motion.h2
            custom={1}
            variants={fadeUp}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            About KaroStartup
          </motion.h2>
          <motion.p custom={2} variants={fadeUp} className="text-white/40 text-lg leading-relaxed mb-6">
            KaroStartup is one of India&apos;s largest startup storytelling platforms — sharing
            thousands of founder journeys and inspiring entrepreneurs across the country. From
            bootstrapped businesses to funded ventures, KaroStartup amplifies the voices of
            India&apos;s builders.
          </motion.p>
          <motion.div custom={3} variants={fadeUp} className="flex items-center justify-center gap-8 text-white/20">
            <div className="text-center">
              <p className="text-3xl font-bold text-amber-400">10K+</p>
              <p className="text-xs text-white/40 mt-1">Stories Shared</p>
            </div>
            <div className="w-px h-10 bg-white/[0.1]" />
            <div className="text-center">
              <p className="text-3xl font-bold text-amber-400">50K+</p>
              <p className="text-xs text-white/40 mt-1">Community Members</p>
            </div>
            <div className="w-px h-10 bg-white/[0.1]" />
            <div className="text-center">
              <p className="text-3xl font-bold text-amber-400">200+</p>
              <p className="text-xs text-white/40 mt-1">Cities in India</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Final CTA ─────────────────────────────────────────────────────────── */

function CTASection() {
  return (
    <section id="cta" className="relative py-24 md:py-36 bg-[#030303] overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[600px] bg-amber-500/[0.06] rounded-full blur-[128px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div custom={0} variants={fadeUp}>
            <Rocket className="h-10 w-10 text-amber-400 mx-auto mb-6" />
          </motion.div>
          <motion.h2
            custom={1}
            variants={fadeUp}
            className="text-3xl md:text-5xl font-bold text-white mb-6"
          >
            Ready to Pitch
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 to-rose-300">
              Your Startup?
            </span>
          </motion.h2>
          <motion.p custom={2} variants={fadeUp} className="text-white/40 text-lg mb-10 max-w-lg mx-auto">
            Join hundreds of founders who have found their path to funding through Karo Pitch.
            Your next investor is just one pitch away.
          </motion.p>
          <motion.div custom={3} variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="px-8 py-3.5 rounded-full bg-amber-500 text-black font-semibold text-sm hover:bg-amber-400 transition-all hover:scale-105 flex items-center gap-2 shadow-lg shadow-amber-500/20"
            >
              Apply Now <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="px-8 py-3.5 rounded-full border border-white/[0.15] text-white/80 font-medium text-sm hover:bg-white/[0.05] transition-all hover:scale-105 flex items-center gap-2"
            >
              Partner With Us <ExternalLink className="h-4 w-4" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Footer ────────────────────────────────────────────────────────────── */

function Footer() {
  return (
    <footer className="bg-[#030303] border-t border-white/[0.06] py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Rocket className="h-5 w-5 text-amber-400" />
              <span className="text-base font-bold text-white">
                Karo<span className="text-amber-400">Pitch</span>
              </span>
            </div>
            <p className="text-sm text-white/30 leading-relaxed">
              Empowering founders from across India to pitch their startups and raise funding.
              A KaroStartup initiative.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#about" className="block text-sm text-white/30 hover:text-white/60 transition-colors">About</a>
              <a href="#how-it-works" className="block text-sm text-white/30 hover:text-white/60 transition-colors">How It Works</a>
              <a href="#categories" className="block text-sm text-white/30 hover:text-white/60 transition-colors">Who Can Apply</a>
              <a href="#investors" className="block text-sm text-white/30 hover:text-white/60 transition-colors">Investors</a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Connect</h4>
            <div className="space-y-2">
              <a href="#" className="block text-sm text-white/30 hover:text-white/60 transition-colors">Twitter</a>
              <a href="#" className="block text-sm text-white/30 hover:text-white/60 transition-colors">LinkedIn</a>
              <a href="#" className="block text-sm text-white/30 hover:text-white/60 transition-colors">Instagram</a>
              <a href="#" className="block text-sm text-white/30 hover:text-white/60 transition-colors">Email Us</a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            © 2026 KaroStartup. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-white/20 hover:text-white/40 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-white/20 hover:text-white/40 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Main Page ─────────────────────────────────────────────────────────── */

export default function Home() {
  return (
    <main className="bg-[#030303] min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <HowItWorksSection />
      <CategoriesSection />
      <InvestorsSection />
      <FeaturedStartupsSection />
      <AboutKaroStartup />
      <CTASection />
      <Footer />
    </main>
  );
}
