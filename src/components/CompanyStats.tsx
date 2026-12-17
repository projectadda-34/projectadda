"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

const BASE_HAPPY_USERS = 400;
const BASE_PROJECTS_DELIVERED = 95;

export default function CompanyStats() {
  const [happyUsers, setHappyUsers] = useState<number>(BASE_HAPPY_USERS);
  const [projectsDelivered, setProjectsDelivered] = useState<number>(BASE_PROJECTS_DELIVERED);
  const [avgRating, setAvgRating] = useState<string>("4.9");

  useEffect(() => {
    let mounted = true;
    async function fetchStats() {
      try {
        const res = await fetch("/api/stats", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (mounted) {
          if (typeof data.happyUsers === "number") setHappyUsers(data.happyUsers);
          if (typeof data.projectsDelivered === "number") setProjectsDelivered(data.projectsDelivered);
          if (typeof data.avgRating === "string") setAvgRating(data.avgRating);
        }
      } catch {
        // Keep fallback values on network error
      }
    }
    fetchStats();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6">
            <div className="text-xs font-medium text-slate-500">Happy Users</div>
            <div className="mt-2 font-heading text-3xl font-extrabold text-[#0B1D3A]">
              {happyUsers}+
            </div>
            <div className="mt-1 text-[11px] text-slate-400">Engineering &amp; CS students</div>
          </div>

          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6">
            <div className="text-xs font-medium text-slate-500">Projects Delivered</div>
            <div className="mt-2 font-heading text-3xl font-extrabold text-[#0B1D3A]">
              {projectsDelivered}+
            </div>
            <div className="mt-1 text-[11px] text-slate-400">Verified source &amp; docs</div>
          </div>

          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6">
            <div className="text-xs font-medium text-slate-500">Monthly Growth</div>
            <div className="mt-2 font-heading text-3xl font-extrabold text-emerald-600">↑42%</div>
            <div className="mt-3 flex items-end gap-1.5 h-6">
              <span className="w-3 h-2 bg-slate-200 rounded-sm" />
              <span className="w-3 h-3 bg-slate-200 rounded-sm" />
              <span className="w-3 h-4 bg-slate-200 rounded-sm" />
              <span className="w-3 h-5 bg-[#FF5A1F]/60 rounded-sm" />
              <span className="w-3 h-6 bg-[#FF5A1F] rounded-sm" />
            </div>
          </div>

          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6">
            <div className="text-xs font-medium text-slate-500">Average Rating</div>
            <div className="mt-2 font-heading text-3xl font-extrabold text-[#0B1D3A]">
              {avgRating} <span className="text-[#FF5A1F] text-xl">/ 5</span>
            </div>
            <div className="mt-2 flex items-center gap-1 text-[#FF5A1F]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#FF5A1F]" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
