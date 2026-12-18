"use client";

import { useState, useEffect } from "react";
import { Star, Quote, CheckCircle2 } from "lucide-react";
import data from "@/data/projects.json";

const EXTRA_REVIEWS = [
  {
    name: "Priya Deshmukh",
    college: "COEP Pune (IT)",
    project: "AI Resume Builder",
    rating: 5,
    comment: "The source code and documentation were super clean. Cleared my final viva with 9.4 SGPA!",
  },
  {
    name: "Aman Gupta",
    college: "NIT Trichy (CSE)",
    project: "Full-Stack E-Commerce",
    rating: 5,
    comment: "Instant download worked smoothly and the setup guide saved me days of debugging.",
  },
  {
    name: "Sneha Iyer",
    college: "VIT Chennai",
    project: "Smart Attendance System",
    rating: 5,
    comment: "Best platform for final year projects. The viva Q&A bank covered every question my panel asked.",
  },
];

export default function ReviewsSection() {
  const [realReviews, setRealReviews] = useState<
    { name: string; college: string; project: string; rating: number; comment: string }[]
  >([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("projectadda_reviews") || "[]");
      if (Array.isArray(saved)) {
        const mapped = saved
          .map((r: { name: string; college: string; project: string; rating: number; text?: string; comment?: string }) => ({
            name: r.name,
            college: r.college,
            project: r.project,
            rating: r.rating || 5,
            comment: r.text || r.comment || "",
          }))
          .sort((a, b) => b.rating - a.rating);
        setRealReviews(mapped);
      }
    } catch {
      // ignore
    }
  }, []);

  const reviews = [...realReviews, ...data.reviews, ...EXTRA_REVIEWS].slice(0, 6);

  return (
    <section id="reviews" className="py-20 border-t border-slate-200/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-[#FF5A1F] uppercase tracking-wider">
            Student Testimonials
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0B1D3A] tracking-tight">
            Trusted by 28,000+ Engineering Students
          </h2>
          <p className="text-slate-500 text-sm sm:text-base">
            See how students from top colleges scored A+ grades with Seekh Se Shuruaat verified projects and viva preparation kits.
          </p>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-[#FF5A1F]/40 transition-all duration-300 relative group"
            >
              <Quote className="w-8 h-8 text-[#FF5A1F]/20 absolute top-5 right-5" />

              <div className="space-y-4">
                {/* Stars */}
                <div className="flex text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between">
                <div>
                  <h4 className="font-heading font-bold text-sm text-[#0B1D3A] flex items-center gap-1.5">
                    {rev.name}
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 inline" />
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {rev.college}
                  </p>
                </div>
                <span className="text-[10px] font-semibold px-2 py-1 rounded bg-slate-100 text-[#FF5A1F] border border-slate-200">
                  {rev.project}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
