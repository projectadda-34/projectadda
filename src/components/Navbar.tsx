"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, User, LogOut, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAdmin, openLoginModal, signOut } = useAuth();

  return (
    <header className="sticky top-4 z-50 w-full px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-xl shadow-lg shadow-slate-900/5 px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/images/logo.png"
              alt="Seekh Se Shuruaat"
              className="w-10 h-10 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
              <span className="font-heading font-bold text-2xl tracking-tight text-[#0B1D3A] flex items-center">
                Seekh <span className="text-[#FF5A1F]">Se Shuruaat</span>
              </span>
              <span className="text-[10px] text-slate-500 font-medium tracking-wider uppercase -mt-1">
                Student Project Marketplace
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7">
            <Link
              href="/"
              className="text-sm font-semibold text-[#0B1D3A] hover:text-[#FF5A1F] transition-colors"
            >
              Home
            </Link>
            {user ? (
              <Link
                href="/profile"
                className="text-sm font-semibold text-[#0B1D3A] hover:text-[#FF5A1F] transition-colors flex items-center gap-1.5"
              >
                <User className="w-4 h-4 text-[#FF5A1F]" />
                Profile
              </Link>
            ) : (
              <button
                onClick={openLoginModal}
                className="text-sm font-semibold text-[#0B1D3A] hover:text-[#FF5A1F] transition-colors flex items-center gap-1.5"
              >
                <User className="w-4 h-4 text-[#FF5A1F]" />
                Profile
              </button>
            )}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <button
                onClick={signOut}
                className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-[#0B1D3A] text-sm font-semibold px-4 py-2 rounded-xl border border-slate-200 transition-all"
              >
                <LogOut className="w-4 h-4 text-[#FF5A1F]" />
                Logout
              </button>
            ) : (
              <button
                onClick={openLoginModal}
                className="inline-flex items-center gap-2 bg-[#FF5A1F] hover:bg-[#e54d16] text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-md shadow-[#FF5A1F]/20 transition-all"
              >
                <User className="w-4 h-4" />
                Login
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex items-center gap-2 p-2.5 rounded-xl text-[#0B1D3A] hover:text-[#FF5A1F] bg-slate-100 border border-slate-200 hover:border-[#FF5A1F]/40 transition-colors"
              aria-label="Open Navigation Drawer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-[#171B24] focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Floating Glassmorphism Nav Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[90] bg-[#0B1D3A]/20 backdrop-blur-md flex justify-end p-3 sm:p-4"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full max-w-xs h-full rounded-3xl bg-white/85 backdrop-blur-2xl border border-white/70 p-6 flex flex-col justify-between shadow-2xl shadow-[#0B1D3A]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
                <span className="font-heading font-bold text-lg text-[#0B1D3A]">Menu</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-xl text-slate-500 hover:text-[#0B1D3A] hover:bg-slate-100 transition-colors"
                  aria-label="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {user && (
                <div className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0B1D3A] truncate">
                      {user.user_metadata?.full_name || "Student"}
                    </span>
                    {isAdmin && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FF5A1F]/10 text-[#FF5A1F] border border-[#FF5A1F]/25">
                        Admin
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 truncate">{user.email}</div>
                </div>
              )}

              <nav className="space-y-1.5">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0B1D3A] hover:bg-slate-100/90 hover:text-[#FF5A1F] transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/projects"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0B1D3A] hover:bg-slate-100/90 hover:text-[#FF5A1F] transition-colors"
                >
                  Projects Directory
                </Link>
                <Link
                  href="/internships"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0B1D3A] hover:bg-slate-100/90 hover:text-[#FF5A1F] transition-colors"
                >
                  Internships
                </Link>
                <Link
                  href="/#custom-project"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0B1D3A] hover:text-[#FF5A1F] hover:bg-slate-100 transition-colors"
                >
                  Custom Project
                </Link>
                {user && (
                  <Link
                    href="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#0B1D3A] hover:bg-slate-100/90 hover:text-[#FF5A1F] transition-colors"
                  >
                    My Profile
                  </Link>
                )}
                {isAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#FF5A1F] bg-[#FF5A1F]/10 border border-[#FF5A1F]/25 hover:bg-[#FF5A1F]/15 transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Admin Dashboard
                  </Link>
                )}
              </nav>
            </div>

            <div className="pt-4 border-t border-slate-200/80 flex flex-col gap-2.5">
              {user ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    signOut();
                  }}
                  className="w-full py-2.5 flex items-center justify-center gap-2 text-sm font-semibold text-red-600 border border-red-200 bg-red-50/70 rounded-xl hover:bg-red-100 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openLoginModal();
                  }}
                  className="w-full py-2.5 text-center text-sm font-semibold text-white bg-[#FF5A1F] rounded-xl hover:bg-[#e54d16] shadow-md shadow-[#FF5A1F]/20 transition-colors"
                >
                  Login with Google
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
