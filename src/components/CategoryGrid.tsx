"use client";

import { useEffect, useState } from "react";
import {
  Globe,
  Brain,
  Smartphone,
  Cpu,
  Code2,
  Layers,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import data from "@/data/projects.json";
import { supabase } from "@/lib/supabase";

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Brain,
  Smartphone,
  Cpu,
  Code2,
  Layers,
};

export default function CategoryGrid() {
  const { categories } = data;
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});
  const [totalProjects, setTotalProjects] = useState<number>(0);

  useEffect(() => {
    let mounted = true;
    async function fetchCategoryCounts() {
      if (!supabase) return;
      const { data: rows, error } = await supabase
        .from("projects")
        .select("category");

      if (!error && rows && mounted) {
        const counts: Record<string, number> = {};
        for (const row of rows) {
          const cat = (row.category || "").trim().toLowerCase();
          if (cat) {
            counts[cat] = (counts[cat] || 0) + 1;
          }
        }
        setCategoryCounts(counts);
        setTotalProjects(rows.length);
      }
    }
    fetchCategoryCounts();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="categories" className="py-20 border-t border-slate-200/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#FF5A1F] uppercase tracking-wider">
              Explore by Domain
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#0B1D3A] tracking-tight">
              Popular Project Categories
            </h2>
            <p className="text-slate-500 text-sm sm:text-base max-w-xl">
              From high-accuracy neural networks to real-time embedded systems, find academic projects curated for your syllabus.
            </p>
          </div>
          <Link
            href="/projects"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-[#FF5A1F] hover:text-[#ff9462] transition-colors mt-4 md:mt-0"
          >
            View all {totalProjects} projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const IconComponent = iconMap[category.icon] || Globe;
            return (
              <Link
                key={category.id}
                href={`/projects?category=${encodeURIComponent(category.name)}`}
                className="group relative bg-white border border-slate-200 hover:border-[#FF5A1F]/60 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#FF5A1F]/5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-[#FF5A1F] group-hover:bg-[#FF5A1F] group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                      {categoryCounts[category.name.trim().toLowerCase()] ?? 0} Projects
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-xl text-[#0B1D3A] group-hover:text-[#FF5A1F] transition-colors mb-2">
                    {category.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 mb-4 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">
                    <span className="text-slate-400">Stacks:</span> {category.popular}
                  </span>
                  <span className="text-[#FF5A1F] font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Mobile View All */}
        <div className="mt-8 text-center md:hidden">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF5A1F]"
          >
            View all {totalProjects} projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
