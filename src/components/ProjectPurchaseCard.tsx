"use client";

import { useState, useEffect } from "react";
import {
  Download,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Presentation,
  Code2,
  Sparkles,
  Share2,
  Check,
} from "lucide-react";
import { Project } from "@/types/project";
import { useAuth } from "@/context/AuthContext";

interface ProjectPurchaseCardProps {
  project: Project;
}

export default function ProjectPurchaseCard({ project }: ProjectPurchaseCardProps) {
  const { requireAuth, user } = useAuth();
  const [copied, setCopied] = useState(false);
  const [gamePoints, setGamePoints] = useState(0);
  const [applyPoints, setApplyPoints] = useState(true);
  const [paying, setPaying] = useState(false);
  const [purchased, setPurchased] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("projectadda_points");
    if (saved) setGamePoints(Number(saved) || 0);
  }, []);

  useEffect(() => {
    if (!user?.email) return;
    const isBought = localStorage.getItem(`projectadda_purchased_${user.email}_${project.slug}`);
    if (isBought === "true") {
      setPurchased(true);
      return;
    }
    // Check Supabase orders for lifetime access across devices
    fetch(`/api/orders?email=${encodeURIComponent(user.email)}`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.orders)) {
          const found = data.orders.some(
            (o: { project_id?: string; status?: string }) =>
              o.project_id === project.id && o.status === "paid"
          );
          if (found) setPurchased(true);
        }
      })
      .catch(() => {});
  }, [user?.email, project.slug, project.id]);

  const basePrice = project.discount_price ?? project.price;
  const pointsDiscount = applyPoints ? Math.min(Math.floor(gamePoints / 2), 300, basePrice - 99) : 0;
  const finalPrice = Math.max(basePrice - Math.max(pointsDiscount, 0), 0);
  const hasDiscount = project.discount_price && project.discount_price < project.price;
  const discountPercent = hasDiscount
    ? Math.round(((project.price - project.discount_price!) / project.price) * 100)
    : null;

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCheckout = () => {
    requireAuth(async () => {
      setPaymentError(null);
      setPaying(true);
      try {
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
          body: JSON.stringify({ amount: finalPrice }),
        });
        const orderData = await orderRes.json();
        if (!orderRes.ok || !orderData.orderId) {
          setPaymentError(orderData.error || "Could not initiate payment.");
          setPaying(false);
          return;
        }

        const RazorpayConstructor = (
          window as unknown as {
            Razorpay: new (opts: Record<string, unknown>) => { open: () => void };
          }
        ).Razorpay;

        const rzp = new RazorpayConstructor({
          key: orderData.keyId,
          amount: orderData.amount,
          currency: orderData.currency,
          name: "Seekh Se Shuruaat",
          description: project.title,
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
              setPurchased(true);
              if (user?.email) {
                localStorage.setItem(`projectadda_purchased_${user.email}_${project.slug}`, "true");
                fetch("/api/orders", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    email: user.email,
                    name: user.user_metadata?.full_name || "Student",
                    projectTitle: project.title,
                    projectSlug: project.slug,
                    amount: finalPrice,
                    paymentId: verifyData.paymentId || "",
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
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xl space-y-6 sticky top-28">
      {/* Price block */}
      <div className="space-y-1">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
          One-Time Student License
        </span>
        <div className="flex items-baseline gap-3">
          <span className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0B1D3A]">
            ₹{finalPrice}
          </span>
          {hasDiscount && (
            <span className="text-base text-slate-500 line-through">
              ₹{project.price}
            </span>
          )}
          {discountPercent && (
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              {discountPercent}% OFF
            </span>
          )}
        </div>
        <p className="text-xs text-slate-500">
          Instant download access immediately after payment. No monthly subscription.
        </p>
      </div>

      {/* Primary CTA */}
      <div className="space-y-2">
        {paymentError && (
          <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-xs text-red-300">
            {paymentError}
          </div>
        )}
        {purchased && (
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4 space-y-3">
            <div className="text-xs text-emerald-700 font-semibold">
              Payment Verified! Your project files are unlocked:
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={project.file_path || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-[#0B1D3A] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Code2 className="w-4 h-4" />
                Download Source Code / GitHub
              </a>
              <a
                href={project.ppt_url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-lg bg-[#0B1D3A] hover:bg-[#132c54] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Presentation className="w-4 h-4" />
                Download Defense PPT
              </a>
              {project.report_url && (
                <div className="mt-2 rounded-lg bg-white border border-slate-200 p-3 space-y-1.5">
                  <div className="text-xs font-bold text-[#0B1D3A] flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#FF5A1F]" />
                    Viva Questions &amp; Answers
                  </div>
                  <div className="text-xs text-slate-600 whitespace-pre-wrap max-h-48 overflow-y-auto leading-relaxed">
                    {project.report_url}
                  </div>
                </div>
              )}
            </div>

            {/* Leave a Review */}
            <div className="mt-3 pt-3 border-t border-emerald-500/20">
              {reviewSubmitted ? (
                <p className="text-xs font-semibold text-emerald-700">
                  Thank you for your {reviewRating}★ review!
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!reviewText.trim()) return;
                    const existing = JSON.parse(localStorage.getItem("projectadda_reviews") || "[]");
                    const newRev = {
                      name: user?.user_metadata?.full_name || "Verified Student",
                      college: "Seekh Se Shuruaat Buyer",
                      project: project.title,
                      rating: reviewRating,
                      text: reviewText.trim(),
                      isReal: true,
                    };
                    localStorage.setItem("projectadda_reviews", JSON.stringify([newRev, ...existing]));
                    setReviewSubmitted(true);
                  }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#0B1D3A]">Rate this project:</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className={`text-sm ${
                            star <= reviewRating ? "text-[#FF5A1F]" : "text-slate-300"
                          }`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    required
                    placeholder="Write your review..."
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full rounded-lg bg-white border border-slate-200 px-3 py-2 text-xs text-[#0B1D3A] focus:outline-none focus:border-[#FF5A1F]"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 rounded-lg bg-[#FF5A1F] hover:bg-[#e04e18] text-white text-xs font-semibold transition-colors"
                  >
                    Submit Review
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
        {!purchased && gamePoints > 0 && (
          <label className="flex items-center justify-between text-xs bg-[#FAF9F6] border border-slate-200 rounded-xl px-3.5 py-2.5 cursor-pointer">
            <span className="text-slate-600">
              Use {gamePoints} Game Points (-₹{Math.max(pointsDiscount, 0)})
            </span>
            <input
              type="checkbox"
              checked={applyPoints}
              onChange={(e) => setApplyPoints(e.target.checked)}
              className="accent-[#FF5A1F]"
            />
          </label>
        )}
        {!purchased && (
          <button
            onClick={handleCheckout}
          disabled={paying}
          className="w-full py-4 px-6 rounded-xl bg-[#FF5A1F] hover:bg-[#f26b2d] disabled:opacity-60 text-white font-heading font-bold text-base shadow-lg shadow-[#FF5A1F]/25 hover:shadow-[#FF5A1F]/40 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
        >
          <Download className="w-5 h-5" />
          {paying ? "Opening Razorpay..." : "Buy Now & Download Kit"}
          </button>
        )}

        <button
          onClick={handleShare}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-[#2A3141] text-xs font-medium text-slate-600 hover:text-[#0B1D3A] border border-slate-200 transition-colors flex items-center justify-center gap-1.5"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" />
              Link Copied to Clipboard!
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4 text-slate-500" />
              Share with Project Teammates
            </>
          )}
        </button>
      </div>

      {/* What's Included Deliverables Checklist */}
      <div className="pt-4 border-t border-slate-200 space-y-3">
        <h4 className="font-heading font-bold text-sm text-[#0B1D3A] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#FF5A1F]" />
          What&apos;s Included in Submission Kit:
        </h4>
        <ul className="space-y-2.5 text-xs text-slate-600">
          <li className="flex items-start gap-2.5">
            <Code2 className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#0B1D3A]">Full Source Code:</strong> Clean, thoroughly commented, and organized with README instructions.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <FileText className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#0B1D3A]">Setup Guide (README):</strong> Step-by-step installation &amp; run instructions included inside the ZIP.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <Presentation className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#0B1D3A]">Viva Defense PPT:</strong> 25+ editable slides designed for your college guide &amp; external examiner panel.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#FF5A1F] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#0B1D3A]">Viva Q&amp;A:</strong> Most frequently asked questions by examiners with model answers.
            </span>
          </li>
        </ul>
      </div>

      {/* Student Guarantee Box */}
      <div className="p-4 rounded-xl bg-[#FAF9F6] border border-slate-200 space-y-2 text-xs">
        <div className="flex items-center gap-2 text-emerald-400 font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>100% Run Guarantee</span>
        </div>
        <p className="text-slate-500 text-[11px] leading-relaxed">
          If you encounter any difficulty running this code on your machine, our technical engineers provide WhatsApp assistance to configure your environment.
        </p>
      </div>
    </div>
  );
}
