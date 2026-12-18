"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { ArrowRight, Star, Zap, Code2, Terminal, Cpu, Database, GitBranch, Cloud, Shield, Braces } from "lucide-react";

export default function Hero() {
  const { requireAuth } = useAuth();

  return (
    <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-24">
      {/* Background radial gradient glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-[#FF7A3D]/15 blur-[130px]" />

      {/* Floating CSE Icons in Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden hidden md:block">
        <div className="absolute top-12 left-[6%] p-2.5 rounded-xl bg-white/80 border border-slate-200/80 text-slate-400 shadow-sm animate-float-slow">
          <Code2 className="w-4 h-4" />
        </div>
        <div className="absolute top-20 right-[7%] p-2.5 rounded-xl bg-white/80 border border-slate-200/80 text-slate-400 shadow-sm animate-float-reverse">
          <Cpu className="w-4 h-4" />
        </div>
        <div className="absolute top-1/2 left-[4%] p-2.5 rounded-xl bg-white/80 border border-slate-200/80 text-slate-400 shadow-sm animate-float-reverse">
          <GitBranch className="w-4 h-4" />
        </div>
        <div className="absolute top-1/2 right-[5%] p-2.5 rounded-xl bg-white/80 border border-slate-200/80 text-slate-400 shadow-sm animate-float-slow">
          <Database className="w-4 h-4" />
        </div>
        <div className="absolute bottom-14 left-[10%] p-2.5 rounded-xl bg-white/80 border border-slate-200/80 text-slate-400 shadow-sm animate-float-slow">
          <Terminal className="w-4 h-4" />
        </div>
        <div className="absolute bottom-20 right-[11%] p-2.5 rounded-xl bg-white/80 border border-slate-200/80 text-slate-400 shadow-sm animate-float-reverse">
          <Cloud className="w-4 h-4" />
        </div>
        <div className="absolute bottom-8 left-[24%] p-2 rounded-xl bg-white/70 border border-slate-200/70 text-slate-400 shadow-sm animate-float-reverse">
          <Shield className="w-3.5 h-3.5" />
        </div>
        <div className="absolute bottom-10 right-[24%] p-2 rounded-xl bg-white/70 border border-slate-200/70 text-slate-400 shadow-sm animate-float-slow">
          <Braces className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
      {/* Top floating badges */}
        <div className="hidden md:flex items-center justify-between text-left mb-4">
          <div className="bg-white border border-slate-200 shadow-sm rounded-xl px-3.5 py-2 text-xs">
            <span className="text-slate-500 block text-[10px]">Just added</span>
            <span className="text-[#0B1D3A] font-semibold">New AI Project</span>
          </div>
          <div className="bg-white border border-slate-200 shadow-sm rounded-xl px-3.5 py-2 text-xs">
            <span className="text-slate-500 block text-[10px]">Rating</span>
            <span className="text-[#FF5A1F] font-bold flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-[#FF5A1F]" /> 4.9 / 5
            </span>
          </div>
        </div>

        {/* Center Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-semibold text-[#0B1D3A] mb-6">
          India&apos;s growing project marketplace
        </div>

        {/* Headline */}
        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#0B1D3A] leading-[1.1]">
          Students ka <span className="text-[#FF5A1F]">#1</span> Seekh Se Shuruaat
        </h1>

        <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-xl mx-auto">
          Ready projects, custom projects aur guidance. Ek jagah.
        </p>

        {/* CTA */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 bg-[#FF5A1F] hover:bg-[#e54d16] text-white font-semibold text-base px-8 py-3.5 rounded-xl shadow-lg shadow-[#FF5A1F]/25 transition-all"
          >
            Explore Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Bottom floating pills */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 max-w-3xl mx-auto text-xs">
          <div className="inline-flex items-center gap-2 bg-white border border-slate-200 shadow-sm px-3.5 py-2 rounded-xl text-[#0B1D3A] font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Orders live
          </div>
          <button
            onClick={() => requireAuth(() => {})}
            className="inline-flex items-center gap-2 bg-white border border-slate-200 shadow-sm hover:border-[#FF5A1F]/50 px-3.5 py-2 rounded-xl text-slate-600 transition-colors"
          >
            <Zap className="w-3.5 h-3.5 text-[#FF5A1F]" />
            Delivery: <span className="text-[#0B1D3A] font-semibold">Instant download</span>
          </button>
        </div>
      </div>
    </section>
  );
}
