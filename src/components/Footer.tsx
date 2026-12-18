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
                alt="Seekh Se Shuruaat"
                className="w-9 h-9 rounded-xl object-cover shadow-sm"
              />
              <span className="font-heading font-bold text-2xl text-[#0B1D3A]">
                Seekh <span className="text-[#FF5A1F]">Se Shuruaat</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed">
              India&apos;s most trusted marketplace for academic projects. Verified IEEE source code, turnkey documentation, and examiner viva prep kits designed to make project submission easy.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/seekh_se_shuruaat/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#FF5A1F] hover:border-[#FF5A1F] transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"/>
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@Seekh-se-shuruaat"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#FF5A1F] hover:border-[#FF5A1F] transition-colors"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/seekh-se-shuruaat-857385457"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#FF5A1F] hover:border-[#FF5A1F] transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c-.97 0-1.75-.79-1.75-1.76s.78-1.75 1.75-1.75 1.75.78 1.75 1.75-.78 1.76-1.75 1.76m1.4 9.74v-8.37H5.06v8.37h2.8z"/>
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
                <span>seekhseshuruaat@gmail.com</span>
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
          <p>© {new Date().getFullYear()} Seekh Se Shuruaat. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-500">Terms of Service</a>
            <a href="#" className="hover:text-slate-500">Privacy Policy</a>

          </div>
        </div>

      </div>
    </footer>
  );
}
