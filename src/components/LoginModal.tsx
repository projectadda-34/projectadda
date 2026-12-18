"use client";

import { useState } from "react";
import { X, Lock, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function LoginModal() {
  const { isLoginModalOpen, closeLoginModal, signInWithGoogle, authError } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  if (!isLoginModalOpen) return null;

  const handleGoogleLogin = async () => {
    setSubmitting(true);
    await signInWithGoogle();
    setSubmitting(false);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={closeLoginModal}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-[#2A3141] bg-[#171B24] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeLoginModal}
          aria-label="Close login modal"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-400 hover:bg-[#202532] hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-xl bg-[#FF7A3D]/15 border border-[#FF7A3D]/30 flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-[#FF7A3D]" />
          </div>

          <h2 className="font-heading text-2xl font-bold text-white">
            Login to Continue
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Sign in with your Google account to access, open, or purchase projects on Seekh Se Shuruaat.
          </p>

          {authError && (
            <div className="mt-4 w-full rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-left text-xs text-red-300 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <button
            onClick={handleGoogleLogin}
            disabled={submitting}
            className="mt-6 w-full flex items-center justify-center gap-3 rounded-xl bg-white hover:bg-gray-100 text-gray-900 font-semibold py-3.5 px-4 shadow-lg transition-all disabled:opacity-60"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            {submitting ? "Redirecting to Google..." : "Continue with Google"}
          </button>

          <p className="mt-4 text-xs text-gray-500">
            Instant &amp; secure sign-in via Google OAuth
          </p>
        </div>
      </div>
    </div>
  );
}
