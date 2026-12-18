"use client";

import Link from "next/link";
import { ArrowRight, FolderOpen } from "lucide-react";

export default function TrendingProjects() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#FF5A1F] uppercase tracking-wider px-3 py-1 rounded-full bg-[#FF5A1F]/10 border border-[#FF5A1F]/20">
              Projects Marketplace
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0B1D3A] tracking-tight">
              Published Projects
            </h2>
            <p className="text-slate-500 text-sm sm:text-base max-w-xl">
              Verified projects added by Seekh Se Shuruaat will appear here.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-gray-200 hover:text-[#0B1D3A] border border-slate-200 text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl transition-colors shrink-0"
          >
            Open Projects Directory
            <ArrowRight className="w-4 h-4 text-[#FF5A1F]" />
          </Link>
        </div>

        {/* Empty State */}
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center mx-auto">
            <FolderOpen className="w-6 h-6 text-[#FF5A1F]" />
          </div>
          <p className="font-heading text-xl font-bold text-[#0B1D3A]">
            No Projects Added Yet
          </p>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Abhi koi project add nahi kiya gaya hai. Admin Panel se publish karne ke baad projects yahan dikhenge.
          </p>
        </div>
      </div>
    </section>
  );
}
