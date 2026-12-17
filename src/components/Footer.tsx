import Link from "next/link";
import {
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#FAF9F6] pt-16 pb-12 text-slate-500 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200/60">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="ProjectAdda"
                className="w-9 h-9 rounded-xl object-cover shadow-sm"
              />
              <span className="font-heading font-bold text-2xl text-[#0B1D3A]">
                Project<span className="text-[#FF5A1F]">Adda</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed">
              India&apos;s most trusted marketplace for academic projects. Verified IEEE source code, turnkey documentation, and examiner viva prep kits designed to make project submission easy.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#FF5A1F] hover:border-[#FF5A1F] transition-colors"
                aria-label="GitHub"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#FF5A1F] hover:border-[#FF5A1F] transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c-.97 0-1.75-.79-1.75-1.76s.78-1.75 1.75-1.75 1.75.78 1.75 1.75-.78 1.76-1.75 1.76m1.4 9.74v-8.37H5.06v8.37h2.8z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#FF5A1F] hover:border-[#FF5A1F] transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-[#0B1D3A] uppercase tracking-wider">
              Project Domains
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="#categories" className="hover:text-[#0B1D3A] transition-colors">
                  Web Development (MERN / Next.js)
                </Link>
              </li>
              <li>
                <Link href="#categories" className="hover:text-[#0B1D3A] transition-colors">
                  AI, Machine Learning &amp; Deep Learning
                </Link>
              </li>
              <li>
                <Link href="#categories" className="hover:text-[#0B1D3A] transition-colors">
                  Mini Projects (Java, C++, PHP)
                </Link>
              </li>
              <li>
                <Link href="#categories" className="hover:text-[#0B1D3A] transition-colors">
                  Mini Projects (Java, C++, PHP)
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-[#0B1D3A] uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="#projects" className="hover:text-[#0B1D3A] transition-colors">
                  Trending Projects
                </Link>
              </li>
              <li>
                <Link href="#custom-project" className="hover:text-[#FF5A1F] transition-colors">
                  Request Custom Project
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="hover:text-[#0B1D3A] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#reviews" className="hover:text-[#0B1D3A] transition-colors">
                  Student Reviews
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-[#0B1D3A] transition-colors">
                  Sell Your Project (Earn Royalty)
                </a>
              </li>
            </ul>
          </div>

          {/* Student Support */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-[#0B1D3A] uppercase tracking-wider">
              Student Support
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>projectadda34@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>WhatsApp: +91 9520762501</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />

              </li>
              <li className="pt-2 text-slate-400">
                Support Hours: Mon-Sun (9 AM - 11 PM IST)
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} ProjectAdda. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-500">Terms of Service</a>
            <a href="#" className="hover:text-slate-500">Privacy Policy</a>

          </div>
        </div>

      </div>
    </footer>
  );
}
