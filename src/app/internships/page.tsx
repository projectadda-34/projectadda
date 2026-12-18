"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { Briefcase, Clock, Award, CheckCircle2, Send, Lock, CreditCard, ExternalLink, FileCheck2 } from "lucide-react";

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe8h_OdzlSdBmhawHXmL2X-1PWJ_KcpE7Co3jXZDFrirX2bnA/viewform?usp=sharing&ouid=112578901533295257435";

const FINAL_GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScGQTNBi9pC3sV8rv6orQUa_3YqOhYkrbv6kyHZw4eIxTyIyw/viewform?usp=publish-editor";

const INTERNSHIPS = [
  {
    title: "Full-Stack Web Development Intern",
    duration: "4 - 8 Weeks",
    mode: "Remote",
    skills: ["Next.js", "React", "Tailwind", "Supabase"],
    perks: "Certificate + Live Project + LOR",
  },
  {
    title: "AI / Machine Learning Intern",
    duration: "6 - 8 Weeks",
    mode: "Remote",
    skills: ["Python", "TensorFlow", "OpenCV", "FastAPI"],
    perks: "Certificate + Real Dataset Project",
  },
  {
    title: "Android App Development Intern",
    duration: "4 - 6 Weeks",
    mode: "Remote",
    skills: ["Kotlin", "Flutter", "Firebase", "REST APIs"],
    perks: "Certificate + Play Store Ready App",
  },
];

export default function InternshipsPage() {
  const { requireAuth, user } = useAuth();
  const [selectedRole, setSelectedRole] = useState(INTERNSHIPS[0].title);
  const [internshipStatus, setInternshipStatus] = useState<"none" | "pending" | "approved">("none");
  const [finalSubmitted, setFinalSubmitted] = useState(false);
  const [roleTasks, setRoleTasks] = useState<Record<string, string[]>>({});
  const [internshipFee, setInternshipFee] = useState<number>(499);
  const [paying, setPaying] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/internship-settings", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (typeof data?.fee === "number" && data.fee > 0) {
          setInternshipFee(data.fee);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch("/api/internship-tasks", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data?.tasks) setRoleTasks(data.tasks);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!user?.email) return;
    fetch(`/api/internships?email=${encodeURIComponent(user.email)}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data?.application?.status === "approved" || data?.application?.status === "pending") {
          setInternshipStatus(data.application.status);
        }
      })
      .catch(() => {});
  }, [user?.email]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1D3A]">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5A1F] uppercase tracking-wider px-3 py-1 rounded-full bg-[#FF5A1F]/10 border border-[#FF5A1F]/20">
            <Briefcase className="w-3.5 h-3.5" />
            Seekh Se Shuruaat Internships
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold">
            Real-World CSE Internships
          </h1>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            Industry-level projects par kaam karo, mentorship pao, aur verified internship certificate earn karo.
          </p>
        </div>

        {/* Internship Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INTERNSHIPS.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <h2 className="font-heading text-lg font-bold text-[#0B1D3A]">{item.title}</h2>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#FF5A1F]" /> {item.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-emerald-400" /> {item.mode}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.skills.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-[#FAF9F6] border border-slate-200 text-slate-600"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-emerald-400 font-medium pt-1">{item.perks}</p>
              </div>

              <button
                onClick={() => {
                  setSelectedRole(item.title);
                  document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full py-2.5 rounded-xl bg-[#FF5A1F] hover:bg-[#f26b2d] text-white text-sm font-semibold transition-colors"
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>

        {/* Sample Certificate Preview */}
        <div className="max-w-3xl mx-auto mb-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF5A1F] bg-[#FF5A1F]/10 border border-[#FF5A1F]/30 px-3 py-1 rounded-full mb-3">
            <Award className="w-3.5 h-3.5" />
            Verified Internship Certificate
          </div>
          <h2 className="font-heading text-2xl font-bold text-[#0B1D3A] mb-2">
            Sample Internship Certificate
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mb-6">
            Internship complete karne ke baad aapko ye verified certificate milega.
          </p>

          <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-[#FAF9F6]">
            <img
              src="/images/sample-certificate.png"
              alt="Sample Internship Certificate"
              className="w-full h-auto object-cover select-none pointer-events-none"
            />
            <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px] flex flex-col items-center justify-center p-4">
              <div className="w-14 h-14 rounded-full bg-white/90 border border-[#FF5A1F]/50 flex items-center justify-center shadow-xl mb-3">
                <Lock className="w-7 h-7 text-[#FF5A1F]" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#0B1D3A] bg-white/90 border border-slate-200 px-4 py-1.5 rounded-full">
                Complete Internship to Unlock
              </span>
            </div>
          </div>
        </div>

        {/* Application & Payment -> Google Form -> Approval -> Tasks & Final Form */}
        <div
          id="apply-form"
          className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8"
        >
          <h2 className="font-heading text-2xl font-bold text-[#0B1D3A] mb-2">
            Internship Registration &amp; Portal
          </h2>
          <p className="text-xs text-slate-500 mb-6">
            {user ? `Logged in as ${user.email}` : "Apply karne ke liye pehle Login karein."}
          </p>

          {internshipStatus === "approved" ? (
            <div className="space-y-6">
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#0B1D3A] text-sm">Internship Approved!</p>
                    <p className="text-xs text-slate-600">
                      Aapke tasks unlock ho gaye hain for <span className="text-[#0B1D3A] font-medium">{selectedRole}</span>.
                    </p>
                  </div>
                </div>
                <a
                  href="/internships/notebook"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#FF5A1F] hover:bg-[#e04e18] text-white text-xs font-semibold px-4 py-2.5 rounded-xl shrink-0 transition-colors"
                >
                  Open Course Notebook →
                </a>
              </div>

              {/* Unlocked Tasks */}
              <div className="rounded-xl bg-[#FAF9F6] border border-slate-200 p-5 space-y-3">
                <h3 className="font-heading font-bold text-[#0B1D3A] text-base flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-[#FF5A1F]" />
                  Assigned Internship Tasks
                </h3>
                <ul className="text-xs text-slate-600 space-y-2 list-disc list-inside">
                  {(roleTasks[selectedRole] || [
                    "Week 1: Project Setup, Architecture & UI Wireframe",
                    "Week 2: Core Backend / API & Database Integration",
                    "Week 3: Testing, Deployment & Documentation",
                  ]).map((task, idx) => (
                    <li key={idx}>{task}</li>
                  ))}
                </ul>
              </div>

              {/* Final Date Submission Form */}
              {finalSubmitted ? (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-5 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  <p className="font-semibold text-[#0B1D3A]">Final Submission Confirmed!</p>
                  <p className="text-xs text-slate-600">
                    Your certificate will be sent to your WhatsApp number shortly.
                  </p>
                </div>
              ) : (
                <div className="space-y-4 pt-2 border-t border-slate-200">
                  <h3 className="font-heading font-bold text-[#0B1D3A] text-base">
                    Final Date Certificate Form
                  </h3>
                  <p className="text-xs text-slate-500">
                    Complete your tasks and submit your details &amp; WhatsApp number in the Final Google Form, then click confirm below.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={FINAL_GOOGLE_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 rounded-xl bg-[#FAF9F6] hover:bg-slate-100 border border-slate-200 text-[#0B1D3A] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 text-[#FF5A1F]" />
                      Open Final Google Form
                    </a>
                    <button
                      type="button"
                      onClick={() => setFinalSubmitted(true)}
                      className="flex-1 py-3 rounded-xl bg-[#FF5A1F] hover:bg-[#f26b2d] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      I Have Submitted the Form
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : internshipStatus === "pending" ? (
            <div className="rounded-xl bg-[#FF5A1F]/10 border border-[#FF5A1F]/30 p-6 text-center space-y-3">
              <Clock className="w-8 h-8 text-[#FF5A1F] mx-auto" />
              <p className="font-semibold text-[#0B1D3A]">Waiting for Admin Approval</p>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Aapki payment aur Google Form submission receive ho gayi hai. Jaise hi Admin approve karenge, aapke Internship Tasks aur Final Certificate Form yahan unlock ho jayenge.
              </p>
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5A1F] hover:underline pt-1"
              >
                Re-open Google Form <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-500 block mb-1">Select Internship Role</label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full bg-[#FAF9F6] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:border-[#FF5A1F]"
                >
                  {INTERNSHIPS.map((i) => (
                    <option key={i.title} value={i.title}>
                      {i.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="rounded-xl bg-[#FAF9F6] border border-slate-200 p-4 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-500">Registration Fee</div>
                  <div className="font-heading text-xl font-bold text-[#0B1D3A]">₹{internshipFee}</div>
                </div>
                <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  Includes Certificate + Mentorship
                </span>
              </div>

              {paymentError && (
                <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-xs text-red-300">
                  {paymentError}
                </div>
              )}

              <button
                type="button"
                disabled={paying}
                onClick={() => {
                  requireAuth(async () => {
                    setPaymentError(null);
                    setPaying(true);
                    try {
                      // Load Razorpay script if not already loaded
                      if (!(window as unknown as { Razorpay?: unknown }).Razorpay) {
                        await new Promise<void>((resolve, reject) => {
                          const script = document.createElement("script");
                          script.src = "https://checkout.razorpay.com/v1/checkout.js";
                          script.onload = () => resolve();
                          script.onerror = () => reject(new Error("Failed to load Razorpay"));
                          document.body.appendChild(script);
                        });
                      }

                      const orderRes = await fetch("/api/razorpay/create-order", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ amount: internshipFee }),
                      });
                      const orderData = await orderRes.json();
                      if (!orderRes.ok || !orderData.orderId) {
                        setPaymentError(orderData.error || "Could not initiate payment.");
                        setPaying(false);
                        return;
                      }

                      const RazorpayConstructor = (window as unknown as { Razorpay: new (opts: Record<string, unknown>) => { open: () => void } }).Razorpay;
                      const rzp = new RazorpayConstructor({
                        key: orderData.keyId,
                        amount: orderData.amount,
                        currency: orderData.currency,
                        name: "Seekh Se Shuruaat",
                        description: `Internship Registration - ${selectedRole}`,
                        order_id: orderData.orderId,
                        prefill: {
                          name: user?.user_metadata?.full_name || "Student",
                          email: user?.email || "",
                        },
                        theme: { color: "#FF5A1F" },
                        handler: async (response: Record<string, string>) => {
                          const verifyRes = await fetch("/api/razorpay/verify", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(response),
                          });
                          const verifyData = await verifyRes.json();
                          if (verifyData.verified) {
                            window.open(GOOGLE_FORM_URL, "_blank", "noopener,noreferrer");
                            setInternshipStatus("pending");
                            if (user?.email) {
                              await fetch("/api/internships", {
                                method: "POST",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                  email: user.email,
                                  name: user.user_metadata?.full_name || "Student",
                                  role: selectedRole,
                                }),
                              }).catch(() => {});
                            }
                          } else {
                            setPaymentError("Payment verification failed. Please contact support.");
                          }
                          setPaying(false);
                        },
                        modal: {
                          ondismiss: () => setPaying(false),
                        },
                      });
                      rzp.open();
                    } catch {
                      setPaymentError("Payment could not be started. Please try again.");
                      setPaying(false);
                    }
                  });
                }}
                className="w-full py-3 rounded-xl bg-[#FF5A1F] hover:bg-[#f26b2d] disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <CreditCard className="w-4 h-4" />
                {paying ? "Opening Razorpay..." : `Pay ₹${internshipFee} & Open Registration Form`}
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
