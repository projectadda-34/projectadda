"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { User, Lock, FolderKanban } from "lucide-react";

export default function ProfilePage() {
  const { user, loading, openLoginModal } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1D3A]">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="text-center py-20 text-slate-500">Loading profile...</div>
        ) : !user ? (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4 my-12">
            <div className="w-12 h-12 rounded-xl bg-[#FF5A1F]/15 border border-[#FF5A1F]/30 flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6 text-[#FF5A1F]" />
            </div>
            <h1 className="font-heading text-2xl font-bold">Login to View Profile</h1>
            <p className="text-sm text-slate-500">
              Sign in with Google to view your points, streak, and unlocked project discounts.
            </p>
            <button
              onClick={openLoginModal}
              className="w-full py-3 rounded-xl bg-[#FF5A1F] hover:bg-[#f26b2d] text-white font-semibold"
            >
              Login with Google
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Profile Header */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-[#FF5A1F]/15 border border-[#FF5A1F]/30 flex items-center justify-center shrink-0">
                <User className="w-8 h-8 text-[#FF5A1F]" />
              </div>
              <div className="text-center sm:text-left">
                <h1 className="font-heading text-2xl font-extrabold text-[#0B1D3A]">
                  {user.user_metadata?.full_name || "Student User"}
                </h1>
                <p className="text-sm text-slate-500 mt-1">{user.email}</p>
                <span className="inline-block mt-2 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                  Verified Google Account
                </span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 bg-[#FF5A1F] hover:bg-[#f26b2d] text-white text-sm font-semibold px-5 py-3 rounded-xl"
              >
                <FolderKanban className="w-4 h-4" />
                Browse Projects
              </Link>
              <Link
                href="/internships"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#0B1D3A] text-sm font-semibold px-5 py-3 rounded-xl border border-slate-200"
              >
                Explore Internships
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
