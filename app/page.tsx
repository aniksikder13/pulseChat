import React from 'react';
import Link from 'next/link';
import {
  Zap,
  Shield,
  Smartphone,
  Search,
  MessageSquare,
  Users,
  ArrowRight,
  Sparkles,
  Layers,
} from 'lucide-react';

export default function MarketingLandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-indigo-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/60 bg-zinc-950/70 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">PulseChat</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-zinc-400 hover:text-white transition">Sign In</Link>
            <Link
              href="/chat"
              className="text-sm px-4 py-2 rounded-xl bg-zinc-100 text-zinc-900 font-semibold hover:bg-zinc-200 transition shadow-sm"
            >
              Open Web App
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-36 pb-20 px-6 max-w-5xl mx-auto text-center relative">
        <div className="absolute inset-0 -z-10 flex items-center justify-center">
          <div className="w-[540px] h-[540px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-xs font-medium text-indigo-300 mb-6">
          <Sparkles className="w-3.5 h-3.5" /> Built for real-time collaboration
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
          Messaging That Feels <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400">
            Instantly Fluid.
          </span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Connect with teams, colleagues, and communities with zero latency, smart catch-up scrolling, and automated registration.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/chat"
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold hover:opacity-95 shadow-xl shadow-indigo-600/25 flex items-center justify-center gap-2 transition"
          >
            Launch Live Demo <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#features"
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 transition font-medium"
          >
            Explore Features
          </a>
        </div>
      </section>

      {/* Bento Grid Feature Showcase */}
      <section id="features" className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-12">Engineered for Frictionless Communication</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/80 transition">
            <Zap className="w-8 h-8 text-indigo-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Smart Auto-Scroll & Catch-Up</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Read conversation history uninterrupted. If incoming messages arrive while viewing older messages, PulseChat displays an interactive catch-up counter instead of forcing viewport jumps.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/80 transition">
            <Shield className="w-8 h-8 text-cyan-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Zero Friction Auth</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Phone-based registration without redundant onboarding steps. Instant session validation.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/80 transition">
            <Users className="w-8 h-8 text-violet-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Multi-User Channels</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Direct and group messaging modes with clear sender identification badges and live indicators.
            </p>
          </div>

          <div className="md:col-span-2 p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/80 transition">
            <Layers className="w-8 h-8 text-emerald-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Linear + WhatsApp Aesthetic</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Subtle glassmorphism, 16–24px radiuses, high contrast typography, and custom micro-interactions on every stroke.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 py-12 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 PulseChat Inc. Built for technical evaluation.</p>
          <div className="flex gap-6">
            <Link href="/chat" className="hover:text-zinc-300">Live App</Link>
            <Link href="/login" className="hover:text-zinc-300">Login</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}