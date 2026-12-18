"use client";

import { useEffect, useState } from "react";
import {
  Search,
  FileDown,
  Video,
  Award,
} from "lucide-react";
import data from "@/data/projects.json";

const stepIcons = [Search, FileDown, Video, Award];

export default function HowItWorks() {
  const { howItWorks } = data;
  const [liveStats, setLiveStats] = useState([
    { value: "95+", label: "Verified Projects" },
    { value: "400+", label: "Students Passed" },
    { value: "4.9/5", label: "Student Satisfaction" },
    { value: "100%", label: "Viva Ready Guarantee" },
  ]);

  useEffect(() => {
    let mounted = true;
    fetch("/api/stats", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((resData) => {
        if (!resData || !mounted) return;
        setLiveStats([
          { value: `${resData.projectsDelivered ?? 95}+`, label: "Verified Projects" },
          { value: `${resData.happyUsers ?? 400}+`, label: "Students Passed" },
          { value: `${resData.avgRating ?? "4.9"}/5`, label: "Student Satisfaction" },
          { value: "100%", label: "Viva Ready Guarantee" },
        ]);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="how-it-works" className="py-20 border-t border-[#2A3141]/50 bg-[#0E1117] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-[#FF7A3D] uppercase tracking-wider">
            Simple 4-Step Process
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            How Seekh Se Shuruaat Works
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            From project selection to your final viva defense, we have automated everything a student needs.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {howItWorks.map((step, index) => {
            const Icon = stepIcons[index] || Search;
            return (
              <div
                key={step.step}
                className="relative bg-[#171B24] border border-[#2A3141] hover:border-[#FF7A3D]/50 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Step Number Watermark */}
                <span className="font-heading font-extrabold text-4xl text-gray-700/30 group-hover:text-[#FF7A3D]/20 transition-colors absolute top-4 right-5 select-none">
                  {step.step}
                </span>

                <div>
                  {/* Icon Circle */}
                  <div className="w-12 h-12 rounded-xl bg-[#202532] border border-[#2A3141] flex items-center justify-center text-[#FF7A3D] mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-heading font-bold text-lg text-white mb-2.5">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Platform Stats Row */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 bg-[#171B24] border border-[#2A3141] rounded-2xl p-6 sm:p-8">
          {liveStats.map((stat, i) => (
            <div key={i} className="text-center space-y-1">
              <span className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white">
                {stat.value}
              </span>
              <p className="text-xs text-gray-400 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
