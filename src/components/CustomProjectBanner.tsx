"use client";

import { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  Headphones,
  CheckCircle,
  FileCheck2,
} from "lucide-react";

export default function CustomProjectBanner() {
  const [submitted, setSubmitted] = useState(false);
  const [topic, setTopic] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic || !phone) {
      alert("Please enter your project topic and WhatsApp number.");
      return;
    }
    try {
      const res = await fetch("/api/custom-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, phone }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        alert("Could not submit request. Please try again.");
      }
    } catch {
      alert("Network error. Please try again.");
    }
  };

  return (
    <section id="custom-project" className="py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* The Orange Banner Container */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#FF7A3D] via-[#f76c2b] to-[#ea580c] p-8 sm:p-12 lg:p-16 shadow-2xl shadow-[#FF7A3D]/20 text-white">
          
          {/* Subtle decorative circles */}
          <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-80 h-80 rounded-full bg-black/10 blur-2xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/20 backdrop-blur-md text-white text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Custom Project Development
              </div>

              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
                Need a Large or Custom Project?
              </h2>

              <p className="text-white/90 text-sm sm:text-base leading-relaxed max-w-xl">
                Share your project topic and WhatsApp number — our team will contact you shortly to build your complete project, documentation, and viva preparation.
              </p>

              {/* Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-medium text-white/95">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-white shrink-0" />
                  <span>100% Plagiarism Free</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-white shrink-0" />
                  <span>Guide Approval Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Headphones className="w-4 h-4 text-white shrink-0" />
                  <span>1-on-1 Google Meet Demo</span>
                </div>
              </div>
            </div>

            {/* Right Quick Inquiry Form */}
            <div className="lg:col-span-5 bg-[#0E1117] rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#2A3141] text-left">
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-white">
                    Request Received!
                  </h3>
                  <p className="text-xs text-gray-400">
                    Your request has been saved! Our team will contact you shortly via WhatsApp or call.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-[#FF7A3D] font-semibold underline"
                  >
                    Submit another requirement
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-heading font-bold text-lg text-white">
                    Share Your Topic &amp; Number
                  </h3>
                  <p className="text-xs text-gray-400">
                    Submit your topic and contact number, and we will reach out to you shortly.
                  </p>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-gray-300">
                      Project Topic / IEEE Title
                    </label>
                    <input
                      type="text"
                      required
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder="e.g. Smart Traffic Control using YOLOv8"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#171B24] border border-[#2A3141] text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF7A3D]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-gray-300">
                      WhatsApp Number (For Instant Specs)
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#171B24] border border-[#2A3141] text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF7A3D]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-xl bg-[#FF7A3D] hover:bg-[#f26b2d] text-white font-bold text-sm shadow-lg shadow-[#FF7A3D]/25 transition-all flex items-center justify-center gap-2"
                  >
                    Request Custom Project Now
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] text-gray-500 text-center">
                    🔒 No spam. Direct technical consultation via WhatsApp or Call.
                  </p>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
