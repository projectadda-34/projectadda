"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { BookOpen, CheckCircle2, Lock, ArrowRight } from "lucide-react";

interface NotebookModule {
  id: string;
  title: string;
  duration: string;
  content: string;
}

const DEFAULT_MODULES: NotebookModule[] = [
  {
    id: "mod-1",
    title: "Module 1: React.js & Frontend Architecture",
    duration: "Week 1",
    content: `React.js is a component-based JavaScript library used to build fast, interactive single-page applications (SPAs). Every part of the user interface—such as a navigation bar, card, or modal—is structured as a reusable component.

Key Concepts:
• Virtual DOM: React computes UI updates in a lightweight in-memory Virtual DOM before applying minimal changes to the real browser DOM, delivering high performance.
• JSX & Components: A declarative syntax combining HTML structure with JavaScript logic inside clean, maintainable functional components.
• Props vs. State: Props pass read-only data from parent to child components, while State manages dynamic internal data that changes on user interaction.
• Hooks (useState, useEffect, useContext): Standard hooks used to manage component state, handle API side effects, and share global authentication or theme context.
• Responsive Layouts: Building mobile-first, accessible interfaces using modern CSS utilities, Flexbox, and CSS Grid.`,
  },
  {
    id: "mod-2",
    title: "Module 2: Node.js & Express.js Backend",
    duration: "Week 2",
    content: `Node.js is a server-side JavaScript runtime built on Chrome's V8 engine. Express.js is the industry-standard minimalist web framework built on top of Node.js for creating RESTful APIs and backend services.

Key Concepts:
• Event-Driven & Non-Blocking I/O: Node.js handles concurrent database queries, file operations, and network requests asynchronously without blocking the main thread.
• REST APIs & HTTP Methods: Standardized communication between client and server using GET (read), POST (create), PUT/PATCH (update), and DELETE (remove).
• Middleware: Functions executed between the incoming request and final response, used for authentication checks, request logging, JSON body parsing, and CORS.
• Status Codes & Error Handling: Proper use of 200 (OK), 201 (Created), 400 (Bad Request), 401 (Unauthorized), 404 (Not Found), and 500 (Server Error) for reliable APIs.`,
  },
  {
    id: "mod-3",
    title: "Module 3: Databases (MongoDB & PostgreSQL)",
    duration: "Week 3",
    content: `Databases provide persistent storage for application data including users, projects, orders, and analytics. Full-stack engineering relies on two primary database paradigms: SQL (Relational) and NoSQL (Document-based).

Key Concepts:
• PostgreSQL (SQL): Stores structured data in tables with rows and columns. Strict schemas, Primary Keys, Foreign Keys, and ACID transactions make it ideal for payments and orders.
• MongoDB (NoSQL): Stores data as flexible JSON-like documents inside collections, useful for rapid iteration and semi-structured data.
• CRUD Operations: Create, Read, Update, and Delete queries form the foundation of all database interactions.
• Indexing & Row Level Security (RLS): Indexes accelerate query performance, while RLS policies enforce strict access control so users can only access their own records.`,
  },
  {
    id: "mod-4",
    title: "Module 4: Full-Stack Integration, Auth & Deployment",
    duration: "Week 4",
    content: `Connecting the frontend, backend APIs, and database securely—and shipping the application to production—completes the full-stack engineering lifecycle.

Key Concepts:
• Authentication & Authorization: Verifying user identity with OAuth 2.0 (Google Sign-In) and JWTs, and enforcing Role-Based Access Control (Admin vs. Student).
• Environment Variables (.env): Keeping API keys, database URLs, and payment secrets out of source code and stored securely in environment configuration.
• Payment Verification: Creating orders on the server and verifying cryptographic signatures to prevent client-side price tampering.
• Production Deployment: Pushing code to GitHub, resolving TypeScript/ESLint build checks, and deploying to cloud platforms with SSL and custom domains.`,
  },
];

export default function InternshipNotebookPage() {
  const { user, loading, openLoginModal } = useAuth();
  const [modules, setModules] = useState<NotebookModule[]>(DEFAULT_MODULES);
  const [activeIdx, setActiveIdx] = useState(0);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    const custom = localStorage.getItem("projectadda_notebook_modules");
    if (custom) {
      try {
        const parsed = JSON.parse(custom);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setModules([...DEFAULT_MODULES, ...parsed]);
        }
      } catch {
        // ignore
      }
    }

    if (!user?.email) return;
    const saved = localStorage.getItem(`projectadda_notebook_progress_${user.email}`);
    if (saved) {
      try {
        setCompletedIds(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
  }, [user?.email]);

  const markComplete = (id: string) => {
    if (!user?.email) return;
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      localStorage.setItem(`projectadda_notebook_progress_${user.email}`, JSON.stringify(next));
      return next;
    });
  };

  const progress = Math.round((completedIds.length / modules.length) * 100);
  const activeMod = modules[activeIdx] || modules[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1D3A]">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading ? (
          <div className="text-center py-20 text-slate-500">Loading notebook...</div>
        ) : !user ? (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4 my-12 shadow-sm">
            <Lock className="w-8 h-8 text-[#FF5A1F] mx-auto" />
            <h1 className="font-heading text-2xl font-bold text-[#0B1D3A]">
              Login to Open Notebook
            </h1>
            <p className="text-sm text-slate-600">
              Sign in with your Google account to access your internship course notebook.
            </p>
            <button
              onClick={openLoginModal}
              className="w-full py-3 rounded-xl bg-[#FF5A1F] hover:bg-[#e04e18] text-white font-semibold"
            >
              Login with Google
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Top Progress Bar */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5A1F]">
                  <BookOpen className="w-4 h-4" />
                  Internship Course Notebook
                </div>
                <h1 className="font-heading text-2xl font-extrabold text-[#0B1D3A] mt-1">
                  Full-Stack Engineering Track
                </h1>
              </div>
              <div className="w-full sm:w-64 space-y-1.5">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Course Progress</span>
                  <span className="text-emerald-600 font-bold">{progress}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-[#FF5A1F] transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Notebook Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Chapters Sidebar */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2 h-fit shadow-sm">
                {modules.map((mod, idx) => {
                  const done = completedIds.includes(mod.id);
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={mod.id}
                      onClick={() => setActiveIdx(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-2 ${
                        active
                          ? "bg-[#FF5A1F]/10 border-[#FF5A1F] text-[#0B1D3A]"
                          : "bg-[#FAF9F6] border-slate-200 text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                          {mod.duration}
                        </div>
                        <div className="text-xs font-semibold mt-0.5">{mod.title}</div>
                      </div>
                      {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Notebook Content */}
              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
                <div>
                  <span className="text-xs font-semibold text-[#FF5A1F]">{activeMod.duration}</span>
                  <h2 className="font-heading text-2xl font-bold text-[#0B1D3A] mt-1">
                    {activeMod.title}
                  </h2>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {activeMod.content}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
                  <button
                    onClick={() => markComplete(activeMod.id)}
                    className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {completedIds.includes(activeMod.id) ? "Completed ✓" : "Mark as Completed"}
                  </button>

                  {activeIdx < modules.length - 1 && (
                    <button
                      onClick={() => setActiveIdx((i) => i + 1)}
                      className="inline-flex items-center gap-1.5 bg-[#FF5A1F] hover:bg-[#e04e18] text-white text-xs font-semibold px-4 py-2.5 rounded-xl"
                    >
                      Next Module
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="text-center">
              <Link href="/internships" className="text-xs text-slate-500 hover:text-[#0B1D3A]">
                ← Back to Internships
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
