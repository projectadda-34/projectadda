"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { Project } from "@/types/project";
import {
  ShieldCheck,
  Plus,
  Trash2,
  FolderKanban,
  Download,
  IndianRupee,
  Users,
  Lock,
  CheckCircle2,
  AlertCircle,
  Home,
  BarChart3,
  Gamepad2,
  LogOut,
  ExternalLink,
  Sparkles,
} from "lucide-react";

type AdminTab = "home" | "stats" | "users" | "orders" | "game" | "projects" | "custom" | "internships" | "notebook";

interface AdminOrderItem {
  id: string;
  email: string;
  name: string;
  projectTitle: string;
  projectSlug: string;
  amount: number;
  paymentId: string;
  createdAt: string;
}

interface InternshipAppItem {
  id: string;
  email: string;
  name: string;
  role: string;
  status: "pending" | "approved";
  createdAt: string;
}

interface CustomRequestItem {
  id: string;
  topic: string;
  phone: string;
  createdAt: string;
}

interface AdminUserItem {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string;
  provider: string;
  created_at: string;
  last_sign_in_at: string | null;
  isAdmin: boolean;
}

export default function AdminDashboardPage() {
  const { user, isAdmin, loading, openLoginModal, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>("home");
  const [projects, setProjects] = useState<Project[]>([]);
  const [adminUsers, setAdminUsers] = useState<AdminUserItem[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [customRequests, setCustomRequests] = useState<CustomRequestItem[]>([]);
  const [internshipApps, setInternshipApps] = useState<InternshipAppItem[]>([]);
  const [orders, setOrders] = useState<AdminOrderItem[]>([]);
  const [internshipTasksMap, setInternshipTasksMap] = useState<Record<string, string[]>>({});
  const [selectedTaskRole, setSelectedTaskRole] = useState("Full-Stack Web Development Intern");
  const [taskEditorText, setTaskEditorText] = useState("");
  const [taskSaveMsg, setTaskSaveMsg] = useState<string | null>(null);
  const [adminInternshipFee, setAdminInternshipFee] = useState("499");
  const [feeSaveMsg, setFeeSaveMsg] = useState<string | null>(null);
  const [dailyQuestionsCount, setDailyQuestionsCount] = useState(0);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Add project form state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Web Development");
  const [price, setPrice] = useState("1499");
  const [discountPrice, setDiscountPrice] = useState("");
  const [techStack, setTechStack] = useState("Python, React, Next.js");
  const [shortDesc, setShortDesc] = useState("");
  const [difficulty, setDifficulty] = useState<"Beginner" | "Intermediate" | "Advanced">("Intermediate");
  const [zipUrl, setZipUrl] = useState("");
  const [pptUrl, setPptUrl] = useState("");
  const [reportUrl, setReportUrl] = useState("");

  // Daily Quiz Generator state
  const [quizQ, setQuizQ] = useState("");
  const [quizOpts, setQuizOpts] = useState("");
  const [quizAns, setQuizAns] = useState("0");
  const [quizMsg, setQuizMsg] = useState<string | null>(null);

  // Notebook Module state
  const [nbTopic, setNbTopic] = useState("Full-Stack Web Development");
  const [nbModules, setNbModules] = useState<
    { id: string; topic?: string; title: string; duration: string; content: string }[]
  >([]);
  const [editingNbId, setEditingNbId] = useState<string | null>(null);
  const [nbTitle, setNbTitle] = useState("");
  const [nbDuration, setNbDuration] = useState("");
  const [nbContent, setNbContent] = useState("");
  const [nbMsg, setNbMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedNb = JSON.parse(localStorage.getItem("projectadda_notebook_modules") || "[]");
      if (Array.isArray(savedNb) && savedNb.length > 0) {
        setNbModules(savedNb);
      } else {
        const defaults = [
          {
            id: "mod-1",
            topic: "Full-Stack Web Development",
            title: "Module 1: React.js & Frontend Architecture",
            duration: "Week 1",
            content:
              "React.js is a component-based JavaScript library used to build fast, interactive single-page applications (SPAs).",
          },
          {
            id: "mod-2",
            topic: "Full-Stack Web Development",
            title: "Module 2: Node.js & Express.js Backend",
            duration: "Week 2",
            content:
              "Node.js is a server-side JavaScript runtime, and Express.js is the standard framework for creating RESTful APIs.",
          },
          {
            id: "mod-3",
            topic: "Full-Stack Web Development",
            title: "Module 3: Databases (MongoDB & PostgreSQL)",
            duration: "Week 3",
            content:
              "Databases provide persistent storage using SQL (PostgreSQL) and NoSQL (MongoDB) with CRUD and Row Level Security.",
          },
          {
            id: "mod-4",
            topic: "Full-Stack Web Development",
            title: "Module 4: Full-Stack Integration, Auth & Deployment",
            duration: "Week 4",
            content:
              "Connect frontend, backend, and database securely with OAuth/JWT, environment variables, and production deployment.",
          },
          {
            id: "ai-1",
            topic: "AI / Machine Learning",
            title: "Module 1: Python, NumPy & Pandas",
            duration: "Week 1",
            content:
              "Master Python data structures, vectorized operations with NumPy, and data cleaning, filtering, and aggregation using Pandas DataFrames.",
          },
          {
            id: "ai-2",
            topic: "AI / Machine Learning",
            title: "Module 2: Supervised & Unsupervised Learning",
            duration: "Week 2",
            content:
              "Understand Linear & Logistic Regression, Decision Trees, Random Forests, K-Means Clustering, and model evaluation metrics (Accuracy, Precision, Recall, F1).",
          },
          {
            id: "ai-3",
            topic: "AI / Machine Learning",
            title: "Module 3: Deep Learning & Neural Networks",
            duration: "Week 3",
            content:
              "Learn Perceptrons, Backpropagation, CNNs for image classification, and Transformers/LLMs for NLP tasks using TensorFlow or PyTorch.",
          },
          {
            id: "ai-4",
            topic: "AI / Machine Learning",
            title: "Module 4: Model Deployment & FastAPI",
            duration: "Week 4",
            content:
              "Export trained models, build inference REST APIs with FastAPI, and integrate AI predictions into a live web frontend.",
          },
          {
            id: "and-1",
            topic: "Android App Development",
            title: "Module 1: Kotlin & Android Studio",
            duration: "Week 1",
            content:
              "Learn Kotlin fundamentals (null safety, data classes, coroutines), Android project structure, Gradle, and Activity/Fragment lifecycles.",
          },
          {
            id: "and-2",
            topic: "Android App Development",
            title: "Module 2: Jetpack Compose & Material UI",
            duration: "Week 2",
            content:
              "Build modern declarative UIs with Jetpack Compose, state hoisting, Navigation Compose, and responsive Material 3 layouts.",
          },
          {
            id: "and-3",
            topic: "Android App Development",
            title: "Module 3: REST APIs, Room DB & Firebase",
            duration: "Week 3",
            content:
              "Fetch remote data with Retrofit, cache offline data with Room Database, and add Google Auth + Firestore with Firebase.",
          },
          {
            id: "and-4",
            topic: "Android App Development",
            title: "Module 4: Testing & Play Store Release",
            duration: "Week 4",
            content:
              "Debug performance with Android Profiler, generate signed APK/AAB bundles, and prepare Play Store listing assets.",
          },
        ];
        setNbModules(defaults);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    setLoadingUsers(true);
    fetch("/api/admin/users", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.users)) setAdminUsers(data.users);
      })
      .catch(() => {})
      .finally(() => setLoadingUsers(false));

    fetch("/api/custom-requests", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.requests)) setCustomRequests(data.requests);
      })
      .catch(() => {});

    fetch("/api/internships", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.applications)) setInternshipApps(data.applications);
      })
      .catch(() => {});

    fetch("/api/internship-tasks", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data?.tasks) {
          setInternshipTasksMap(data.tasks);
          const initial = data.tasks["Full-Stack Web Development Intern"] || [];
          setTaskEditorText(initial.join("\n"));
        }
      })
      .catch(() => {});
    fetch("/api/internship-settings", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (typeof data?.fee === "number") setAdminInternshipFee(String(data.fee));
      })
      .catch(() => {});

    fetch("/api/orders", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.orders)) setOrders(data.orders);
      })
      .catch(() => {});
  }, [isAdmin]);

  useEffect(() => {
    const savedDaily = localStorage.getItem("projectadda_daily_questions");
    if (savedDaily) {
      try {
        const parsed = JSON.parse(savedDaily);
        if (Array.isArray(parsed)) setDailyQuestionsCount(parsed.length);
      } catch {
        // ignore
      }
    }

    if (!isSupabaseConfigured || !supabase) return;
    supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data) setProjects(data as Project[]);
      });
  }, []);

  const totalDownloads = projects.reduce((acc, p) => acc + (p.downloads || 0), 0);
  const estimatedRevenue = projects.reduce(
    (acc, p) => acc + (p.discount_price ?? p.price) * (p.downloads || 0),
    0
  );
  const categoriesCount = new Set(projects.map((p) => p.category)).size;

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const newProject: Project = {
      id: `proj-${Date.now()}`,
      title,
      slug,
      description: shortDesc || `${title} complete source code, report, and viva kit.`,
      category,
      price: Number(price) || 999,
      discount_price: discountPrice ? Number(discountPrice) : null,
      tech_stack: techStack.split(",").map((s) => s.trim()).filter(Boolean),
      features: ["Full Source Code", "Defense PPT", "Viva Questions & Answers"],
      demo_video_url: null,
      screenshots: [],
      file_path: zipUrl || null,
      ppt_url: pptUrl || null,
      report_url: reportUrl || null,
      created_at: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProject),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: "error", text: `Supabase insert error: ${data.error}` });
        return;
      }
      setStatusMsg({ type: "success", text: `"${title}" added to Supabase & live website!` });
    } catch {
      setStatusMsg({ type: "error", text: "Failed to publish project." });
      return;
    }

    setProjects((prev) => [newProject, ...prev]);
    setTitle("");
    setShortDesc("");
    setDiscountPrice("");
  };

  const handleDeleteProject = async (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (isSupabaseConfigured && supabase) {
      await supabase.from("projects").delete().eq("id", id);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-400">Checking admin session...</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#171B24] border border-[#2A3141] rounded-2xl p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#FF7A3D]/15 border border-[#FF7A3D]/30 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6 text-[#FF7A3D]" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-white">Admin Panel Login</h1>
          <p className="text-sm text-gray-400">
            Sign in with your Seekh Se Shuruaat Admin Gmail to access the control center.
          </p>
          <button
            onClick={openLoginModal}
            className="w-full py-3 rounded-xl bg-[#FF7A3D] hover:bg-[#f26b2d] text-white font-semibold"
          >
            Login with Google
          </button>
          <Link href="/" className="block text-xs text-gray-400 hover:text-white pt-2">
            ← Back to User Website
          </Link>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#171B24] border border-red-500/30 rounded-2xl p-8 text-center space-y-4">
          <AlertCircle className="w-10 h-10 text-red-400 mx-auto" />
          <h1 className="font-heading text-2xl font-bold text-white">Access Denied</h1>
          <p className="text-sm text-gray-400">
            Logged in as <span className="text-white font-medium">{user.email}</span>. Only the Admin Gmail can access this panel.
          </p>
          <Link href="/" className="inline-block text-sm text-[#FF7A3D] hover:underline">
            ← Go to User Website
          </Link>
        </div>
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: React.ElementType }[] = [
    { id: "home", label: "Home", icon: Home },
    { id: "stats", label: "Statistics", icon: BarChart3 },
    { id: "users", label: "Users Data", icon: Users },
    { id: "orders", label: "Project Orders", icon: CheckCircle2 },
    { id: "custom", label: "Custom Requests", icon: Sparkles },
    { id: "internships", label: "Internships", icon: CheckCircle2 },
    { id: "notebook", label: "Notebook", icon: FolderKanban },
    { id: "projects", label: "Projects", icon: FolderKanban },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0E1117]">
      {/* Dedicated Admin Sidebar */}
      <aside className="w-full md:w-64 bg-[#171B24] border-b md:border-b-0 md:border-r border-[#2A3141] p-5 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FF7A3D] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-heading font-bold text-white leading-tight">Seekh Se Shuruaat</div>
              <div className="text-[10px] uppercase tracking-wider text-[#FF7A3D] font-semibold">
                Admin Panel
              </div>
            </div>
          </div>

          <nav className="flex md:flex-col gap-1.5 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#FF7A3D] text-white"
                      : "text-gray-300 hover:bg-[#202532] hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden md:flex flex-col gap-2 pt-6 border-t border-[#2A3141]">
          <Link
            href="/"
            className="flex items-center gap-2 text-xs text-gray-400 hover:text-white px-3 py-2 rounded-lg hover:bg-[#202532]"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View User Website
          </Link>
          <button
            onClick={signOut}
            className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 px-3 py-2 rounded-lg hover:bg-red-500/10 text-left"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout ({user.email})
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 sm:p-8 max-w-6xl w-full mx-auto space-y-8">
        {(activeTab === "home" || activeTab === "stats") && (
          <div className="space-y-6">
            <div>
              <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                {activeTab === "home" ? "Admin Home" : "Website Statistics"}
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Complete overview of Seekh Se Shuruaat projects, downloads, revenue, and daily games.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-5">
                <div className="flex items-center justify-between text-gray-400 text-xs font-medium">
                  <span>Total Projects</span>
                  <FolderKanban className="w-4 h-4 text-[#FF7A3D]" />
                </div>
                <p className="mt-2 font-heading text-3xl font-bold text-white">{projects.length}</p>
              </div>
              <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-5">
                <div className="flex items-center justify-between text-gray-400 text-xs font-medium">
                  <span>Total Downloads</span>
                  <Download className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="mt-2 font-heading text-3xl font-bold text-white">
                  {totalDownloads.toLocaleString()}
                </p>
              </div>
              <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-5">
                <div className="flex items-center justify-between text-gray-400 text-xs font-medium">
                  <span>Estimated Revenue</span>
                  <IndianRupee className="w-4 h-4 text-amber-400" />
                </div>
                <p className="mt-2 font-heading text-3xl font-bold text-white">
                  ₹{estimatedRevenue.toLocaleString()}
                </p>
              </div>
              <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-5">
                <div className="flex items-center justify-between text-gray-400 text-xs font-medium">
                  <span>Daily Quiz Questions</span>
                  <Gamepad2 className="w-4 h-4 text-sky-400" />
                </div>
                <p className="mt-2 font-heading text-3xl font-bold text-white">{dailyQuestionsCount}</p>
                <span className="text-[11px] text-gray-500">{categoriesCount} active categories</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold text-white">
                Users Data ({adminUsers.length})
              </h2>
              <button
                onClick={async () => {
                  setLoadingUsers(true);
                  try {
                    const res = await fetch("/api/admin/users", { cache: "no-store" });
                    const data = await res.json();
                    if (Array.isArray(data.users)) setAdminUsers(data.users);
                  } finally {
                    setLoadingUsers(false);
                  }
                }}
                className="text-xs px-3 py-1.5 rounded-lg bg-[#202532] hover:bg-[#2A3141] text-gray-200 border border-[#2A3141] transition-colors"
              >
                {loadingUsers ? "Refreshing..." : "Refresh"}
              </button>
            </div>

            {loadingUsers && adminUsers.length === 0 ? (
              <div className="text-sm text-gray-400 py-6 text-center">Loading users from Supabase...</div>
            ) : adminUsers.length === 0 ? (
              <div className="text-sm text-gray-400 py-6 text-center">No users found in Supabase Auth.</div>
            ) : (
              <div className="space-y-3">
                {adminUsers.map((u) => (
                  <div
                    key={u.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#0E1117] border border-[#2A3141]"
                  >
                    <div className="space-y-1">
                      <div className="font-medium text-white flex items-center gap-2">
                        <span>{u.full_name}</span>
                        <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#202532] text-gray-300 border border-[#2A3141] uppercase">
                          {u.provider}
                        </span>
                      </div>
                      <div className="text-xs text-gray-400">{u.email}</div>
                      <div className="text-[11px] text-gray-500">
                        Joined: {new Date(u.created_at).toLocaleDateString()}
                        {u.last_sign_in_at
                          ? ` • Last sign-in: ${new Date(u.last_sign_in_at).toLocaleDateString()}`
                          : " • Never signed in"}
                      </div>
                    </div>
                    <span
                      className={`self-start sm:self-center text-xs px-2.5 py-1 rounded-full border ${
                        u.isAdmin
                          ? "bg-[#FF7A3D]/15 text-[#FF7A3D] border-[#FF7A3D]/30"
                          : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                      }`}
                    >
                      {u.isAdmin ? "Admin" : "User"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "orders" && (
          <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold text-white">
                Project Orders ({orders.length})
              </h2>
              <button
                onClick={async () => {
                  const res = await fetch("/api/orders", { cache: "no-store" });
                  const data = await res.json();
                  if (Array.isArray(data.orders)) setOrders(data.orders);
                }}
                className="text-xs px-3 py-1.5 rounded-lg bg-[#202532] hover:bg-[#2A3141] text-gray-200 border border-[#2A3141] transition-colors"
              >
                Refresh
              </button>
            </div>

            {orders.length === 0 ? (
              <div className="text-sm text-gray-400 py-8 text-center">
                Abhi koi project purchase nahi hua hai.
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#0E1117] border border-[#2A3141]"
                  >
                    <div className="space-y-1">
                      <div className="font-medium text-white">{order.projectTitle}</div>
                      <div className="text-xs text-gray-300">
                        {order.name} ({order.email})
                      </div>
                      <div className="text-[11px] text-gray-500">
                        Payment ID: {order.paymentId || "N/A"} •{" "}
                        {new Date(order.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <span className="self-start sm:self-center text-sm font-bold px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      ₹{order.amount}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "custom" && (
          <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold text-white">
                Custom Project Requests ({customRequests.length})
              </h2>
              <button
                onClick={async () => {
                  const res = await fetch("/api/custom-requests", { cache: "no-store" });
                  const data = await res.json();
                  if (Array.isArray(data.requests)) setCustomRequests(data.requests);
                }}
                className="text-xs px-3 py-1.5 rounded-lg bg-[#202532] hover:bg-[#2A3141] text-gray-200 border border-[#2A3141] transition-colors"
              >
                Refresh
              </button>
            </div>

            {customRequests.length === 0 ? (
              <div className="text-sm text-gray-400 py-8 text-center">
                Abhi koi custom project request nahi aayi hai.
              </div>
            ) : (
              <div className="space-y-3">
                {customRequests.map((req) => (
                  <div
                    key={req.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#0E1117] border border-[#2A3141]"
                  >
                    <div className="space-y-1">
                      <div className="font-medium text-white">{req.topic}</div>
                      <div className="text-xs text-[#FF7A3D] font-medium">
                        WhatsApp / Phone: {req.phone}
                      </div>
                      <div className="text-[11px] text-gray-500">
                        Submitted: {new Date(req.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <a
                      href={`https://wa.me/${req.phone.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="self-start sm:self-center text-xs px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors"
                    >
                      Contact on WhatsApp
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "notebook" && (
          <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-heading text-xl font-bold text-white">
                  Notebook Pages Manager
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Select a topic to view, edit, delete, or add new notebook pages.
                </p>
              </div>
              <select
                value={nbTopic}
                onChange={(e) => setNbTopic(e.target.value)}
                className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
              >
                <option value="Full-Stack Web Development">Full-Stack Web Development</option>
                <option value="AI / Machine Learning">AI / Machine Learning</option>
                <option value="Android App Development">Android App Development</option>
              </select>
            </div>

            {nbMsg && (
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs text-emerald-300">
                {nbMsg}
              </div>
            )}

            {/* Pages for selected topic */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Pages for {nbTopic} ({nbModules.filter((m) => (m.topic || "Full-Stack Web Development") === nbTopic).length})
              </h3>
              {nbModules.filter((m) => (m.topic || "Full-Stack Web Development") === nbTopic).length === 0 ? (
                <p className="text-xs text-gray-500">
                  No custom pages for this topic yet. Add a new page below.
                </p>
              ) : (
                nbModules
                  .filter((m) => (m.topic || "Full-Stack Web Development") === nbTopic)
                  .map((mod) => (
                    <div
                      key={mod.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0E1117] border border-[#2A3141]"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] text-[#FF7A3D] font-semibold">{mod.duration}</div>
                        <div className="text-sm font-semibold text-white truncate">{mod.title}</div>
                        <div className="text-xs text-gray-400 line-clamp-1">{mod.content}</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNbId(mod.id);
                            setNbTitle(mod.title);
                            setNbDuration(mod.duration);
                            setNbContent(mod.content);
                          }}
                          className="text-xs px-3 py-1.5 rounded-lg bg-[#202532] hover:bg-[#2A3141] text-gray-200 border border-[#2A3141]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const next = nbModules.filter((m) => m.id !== mod.id);
                            localStorage.setItem("projectadda_notebook_modules", JSON.stringify(next));
                            setNbModules(next);
                          }}
                          className="text-xs px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
              )}
            </div>

            {/* Add / Edit Page Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!nbTitle.trim() || !nbContent.trim()) return;
                let next;
                if (editingNbId) {
                  next = nbModules.map((m) =>
                    m.id === editingNbId
                      ? {
                          ...m,
                          topic: nbTopic,
                          title: nbTitle.trim(),
                          duration: nbDuration.trim() || "Extra Notes",
                          content: nbContent.trim(),
                        }
                      : m
                  );
                  setNbMsg("Page updated!");
                  setEditingNbId(null);
                } else {
                  next = [
                    ...nbModules,
                    {
                      id: `mod-${Date.now()}`,
                      topic: nbTopic,
                      title: nbTitle.trim(),
                      duration: nbDuration.trim() || "Extra Notes",
                      content: nbContent.trim(),
                    },
                  ];
                  setNbMsg(`New page added to ${nbTopic}!`);
                }
                localStorage.setItem("projectadda_notebook_modules", JSON.stringify(next));
                setNbModules(next);
                setNbTitle("");
                setNbDuration("");
                setNbContent("");
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#2A3141]"
            >
              <input
                type="text"
                required
                placeholder="Page Title (e.g. Module 5: System Design)"
                value={nbTitle}
                onChange={(e) => setNbTitle(e.target.value)}
                className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
              />
              <input
                type="text"
                placeholder="Duration / Label (e.g. Week 5)"
                value={nbDuration}
                onChange={(e) => setNbDuration(e.target.value)}
                className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
              />
              <textarea
                rows={4}
                required
                placeholder="Write detailed theory notes..."
                value={nbContent}
                onChange={(e) => setNbContent(e.target.value)}
                className="md:col-span-2 bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
              />
              <div className="md:col-span-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#FF7A3D] hover:bg-[#f26b2d] text-white text-sm font-semibold px-6 py-2.5 rounded-xl"
                >
                  <Plus className="w-4 h-4" />
                  {editingNbId ? "Update Page" : "Add New Page"}
                </button>
                {editingNbId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingNbId(null);
                      setNbTitle("");
                      setNbDuration("");
                      setNbContent("");
                    }}
                    className="text-xs text-gray-400 hover:text-white"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {activeTab === "internships" && (
          <>
          <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-6 space-y-4 mb-6">
            <h2 className="font-heading text-xl font-bold text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-[#FF7A3D]" />
              Add Internship Notebook Notes
            </h2>
            {nbMsg && (
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs text-emerald-300">
                {nbMsg}
              </div>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!nbTitle.trim() || !nbContent.trim()) return;
                let next;
                if (editingNbId) {
                  next = nbModules.map((m) =>
                    m.id === editingNbId
                      ? {
                          ...m,
                          title: nbTitle.trim(),
                          duration: nbDuration.trim() || "Extra Notes",
                          content: nbContent.trim(),
                        }
                      : m
                  );
                  setNbMsg("Notebook module updated!");
                  setEditingNbId(null);
                } else {
                  next = [
                    ...nbModules,
                    {
                      id: `mod-${Date.now()}`,
                      title: nbTitle.trim(),
                      duration: nbDuration.trim() || "Extra Notes",
                      content: nbContent.trim(),
                    },
                  ];
                  setNbMsg(`Module added! Total custom modules: ${next.length}`);
                }
                localStorage.setItem("projectadda_notebook_modules", JSON.stringify(next));
                setNbModules(next);
                setNbTitle("");
                setNbDuration("");
                setNbContent("");
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <input
                type="text"
                required
                placeholder="Module Title (e.g. Module 5: System Design)"
                value={nbTitle}
                onChange={(e) => setNbTitle(e.target.value)}
                className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
              />
              <input
                type="text"
                placeholder="Duration / Label (e.g. Week 5)"
                value={nbDuration}
                onChange={(e) => setNbDuration(e.target.value)}
                className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
              />
              <textarea
                rows={3}
                required
                placeholder="Write detailed theory notes..."
                value={nbContent}
                onChange={(e) => setNbContent(e.target.value)}
                className="md:col-span-2 bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
              />
              <div className="md:col-span-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#FF7A3D] hover:bg-[#f26b2d] text-white text-sm font-semibold px-6 py-2.5 rounded-xl"
                >
                  <Plus className="w-4 h-4" />
                  {editingNbId ? "Update Module" : "Add Notes to Notebook"}
                </button>
                {editingNbId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingNbId(null);
                      setNbTitle("");
                      setNbDuration("");
                      setNbContent("");
                    }}
                    className="text-xs text-gray-400 hover:text-white"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>

            <div className="pt-4 border-t border-[#2A3141] space-y-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Custom Notebook Modules ({nbModules.length})
              </h3>
              {nbModules.length === 0 ? (
                <p className="text-xs text-gray-500">
                  No custom modules added yet. Use the form above to add notes.
                </p>
              ) : (
                nbModules.map((mod) => (
                  <div
                    key={mod.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0E1117] border border-[#2A3141]"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] text-[#FF7A3D] font-semibold">{mod.duration}</div>
                      <div className="text-sm font-semibold text-white truncate">{mod.title}</div>
                      <div className="text-xs text-gray-400 line-clamp-1">{mod.content}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingNbId(mod.id);
                          setNbTitle(mod.title);
                          setNbDuration(mod.duration);
                          setNbContent(mod.content);
                        }}
                        className="text-xs px-3 py-1.5 rounded-lg bg-[#202532] hover:bg-[#2A3141] text-gray-200 border border-[#2A3141]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const next = nbModules.filter((m) => m.id !== mod.id);
                          localStorage.setItem("projectadda_notebook_modules", JSON.stringify(next));
                          setNbModules(next);
                        }}
                        className="text-xs px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-xl font-bold text-white">
                Internship Approvals ({internshipApps.length})
              </h2>
              <button
                onClick={async () => {
                  const res = await fetch("/api/internships", { cache: "no-store" });
                  const data = await res.json();
                  if (Array.isArray(data.applications)) setInternshipApps(data.applications);
                }}
                className="text-xs px-3 py-1.5 rounded-lg bg-[#202532] hover:bg-[#2A3141] text-gray-200 border border-[#2A3141] transition-colors"
              >
                Refresh
              </button>
            </div>

            {internshipApps.length === 0 ? (
              <div className="text-sm text-gray-400 py-8 text-center">
                Abhi koi internship application nahi aayi hai.
              </div>
            ) : (
              <div className="space-y-3">
                {internshipApps.map((app) => (
                  <div
                    key={app.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#0E1117] border border-[#2A3141]"
                  >
                    <div className="space-y-1">
                      <div className="font-medium text-white flex items-center gap-2">
                        <span>{app.name}</span>
                        <span
                          className={`text-[11px] px-2 py-0.5 rounded-full border ${
                            app.status === "approved"
                              ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                              : "bg-[#FF7A3D]/15 text-[#FF7A3D] border-[#FF7A3D]/30"
                          }`}
                        >
                          {app.status === "approved" ? "Approved" : "Pending"}
                        </span>
                      </div>
                      <div className="text-xs text-gray-400">{app.email}</div>
                      <div className="text-xs text-[#FF7A3D]">{app.role}</div>
                      <div className="text-[11px] text-gray-500">
                        Applied: {new Date(app.createdAt).toLocaleString()}
                      </div>
                    </div>

                    <button
                      onClick={async () => {
                        const nextStatus = app.status === "approved" ? "pending" : "approved";
                        const res = await fetch("/api/internships", {
                          method: "PATCH",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ id: app.id, status: nextStatus }),
                        });
                        if (res.ok) {
                          setInternshipApps((prev) =>
                            prev.map((item) =>
                              item.id === app.id ? { ...item, status: nextStatus } : item
                            )
                          );
                        }
                      }}
                      className={`self-start sm:self-center text-xs font-semibold px-3.5 py-2 rounded-lg border transition-colors ${
                        app.status === "approved"
                          ? "bg-[#202532] text-gray-300 border-[#2A3141] hover:bg-red-500/15 hover:text-red-400"
                          : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25"
                      }`}
                    >
                      {app.status === "approved" ? "Revoke Approval" : "Approve Internship"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-6 space-y-4 mt-6">
            <h2 className="font-heading text-xl font-bold text-white">
              Edit Internship Tasks (By Role)
            </h2>
            <p className="text-xs text-gray-400">
              Select an internship role and edit its tasks (one task per line).
            </p>
            <select
              value={selectedTaskRole}
              onChange={(e) => {
                const role = e.target.value;
                setSelectedTaskRole(role);
                setTaskEditorText((internshipTasksMap[role] || []).join("\n"));
                setTaskSaveMsg(null);
              }}
              className="w-full bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
            >
              <option value="Full-Stack Web Development Intern">Full-Stack Web Development Intern</option>
              <option value="AI / ML & Data Science Intern">AI / ML &amp; Data Science Intern</option>
              <option value="Android App Development Intern">Android App Development Intern</option>
            </select>
            <textarea
              rows={5}
              value={taskEditorText}
              onChange={(e) => setTaskEditorText(e.target.value)}
              placeholder="Enter one task per line..."
              className="w-full bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
            />
            {taskSaveMsg && (
              <div className="text-xs text-emerald-400 font-medium">{taskSaveMsg}</div>
            )}
            <button
              onClick={async () => {
                const tasks = taskEditorText
                  .split("\n")
                  .map((t) => t.trim())
                  .filter(Boolean);
                const res = await fetch("/api/internship-tasks", {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ role: selectedTaskRole, tasks }),
                });
                if (res.ok) {
                  const data = await res.json();
                  if (data?.tasks) setInternshipTasksMap(data.tasks);
                  setTaskSaveMsg(`Tasks saved for ${selectedTaskRole}!`);
                }
              }}
              className="px-5 py-2.5 rounded-xl bg-[#FF7A3D] hover:bg-[#f26b2d] text-white text-sm font-semibold transition-colors"
            >
              Save Tasks
            </button>
          </div>
          <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-6 space-y-4 mt-6">
            <h2 className="font-heading text-xl font-bold text-white">
              Internship Registration Fee (₹)
            </h2>
            <p className="text-xs text-gray-400">
              Update the registration fee charged via Razorpay on the Internships page.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="number"
                min={1}
                value={adminInternshipFee}
                onChange={(e) => setAdminInternshipFee(e.target.value)}
                className="w-40 bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
              />
              <button
                onClick={async () => {
                  setFeeSaveMsg(null);
                  const res = await fetch("/api/internship-settings", {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ fee: Number(adminInternshipFee) }),
                  });
                  if (res.ok) {
                    setFeeSaveMsg(`Internship fee updated to ₹${adminInternshipFee}!`);
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-[#FF7A3D] hover:bg-[#f26b2d] text-white text-sm font-semibold transition-colors"
              >
                Save Fee
              </button>
            </div>
            {feeSaveMsg && (
              <div className="text-xs text-emerald-400 font-medium">{feeSaveMsg}</div>
            )}
          </div>
          </>
        )}

        {activeTab === "game" && (
          <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="font-heading text-xl font-bold text-white flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-[#FF7A3D]" />
                Daily Game Question Generator (+2 pts)
              </h2>
              <button
                type="button"
                onClick={async () => {
                  setQuizMsg("Generating AI questions...");
                  const res = await fetch("/api/generate-quiz", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ topic: "DSA, OS, DBMS, System Design, React" }),
                  });
                  const data = await res.json();
                  if (Array.isArray(data.questions)) {
                    localStorage.setItem("projectadda_daily_questions", JSON.stringify(data.questions));
                    setDailyQuestionsCount(data.questions.length);
                    setQuizMsg(`AI generated ${data.questions.length} daily questions (${data.source})!`);
                  }
                }}
                className="inline-flex items-center gap-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-semibold px-4 py-2 rounded-xl"
              >
                AI Generate 5 Daily Questions
              </button>
            </div>

            {quizMsg && (
              <div className="mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs text-emerald-300">
                {quizMsg}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const options = quizOpts.split(",").map((s) => s.trim()).filter(Boolean);
                if (!quizQ || options.length < 2) return;
                const existing = JSON.parse(localStorage.getItem("projectadda_daily_questions") || "[]");
                const next = [
                  ...existing,
                  { q: quizQ, options, answer: Math.min(Number(quizAns) || 0, options.length - 1) },
                ];
                localStorage.setItem("projectadda_daily_questions", JSON.stringify(next));
                setDailyQuestionsCount(next.length);
                setQuizQ("");
                setQuizOpts("");
                setQuizMsg(`Daily question added! Total daily questions: ${next.length}`);
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <input
                type="text"
                required
                placeholder="Question (e.g. What is time complexity of Merge Sort?)"
                value={quizQ}
                onChange={(e) => setQuizQ(e.target.value)}
                className="md:col-span-2 bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
              />
              <input
                type="text"
                required
                placeholder="4 Options (comma separated)"
                value={quizOpts}
                onChange={(e) => setQuizOpts(e.target.value)}
                className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
              />
              <input
                type="number"
                min={0}
                max={3}
                required
                placeholder="Correct Option Index (0 to 3)"
                value={quizAns}
                onChange={(e) => setQuizAns(e.target.value)}
                className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
              />
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#FF7A3D] hover:bg-[#f26b2d] text-white text-sm font-semibold px-6 py-2.5 rounded-xl"
                >
                  <Plus className="w-4 h-4" />
                  Add Daily Question
                </button>
              </div>
            </form>
          </div>
        )}

        {(activeTab === "projects" || activeTab === "home") && (
          <div className="space-y-6">
            <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-6">
              <h2 className="font-heading text-xl font-bold text-white flex items-center gap-2 mb-4">
                <Plus className="w-5 h-5 text-[#FF7A3D]" />
                Add New Project
              </h2>

              {statusMsg && (
                <div
                  className={`mb-4 rounded-xl p-3 text-xs flex items-center gap-2 border ${
                    statusMsg.type === "success"
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                      : "bg-red-500/10 border-red-500/30 text-red-300"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{statusMsg.text}</span>
                </div>
              )}

              <form onSubmit={handleAddProject} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Project Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
                >
                  <option value="Web Development">Web Development</option>
                  <option value="AI / ML">AI / ML</option>
                  <option value="Mini Projects">Mini Projects</option>
                </select>
                <input
                  type="number"
                  required
                  placeholder="Price (₹)"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
                />
                <input
                  type="number"
                  placeholder="Discount Price (₹, optional)"
                  value={discountPrice}
                  onChange={(e) => setDiscountPrice(e.target.value)}
                  className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
                />
                <input
                  type="text"
                  placeholder="Tech Stack (comma separated)"
                  value={techStack}
                  onChange={(e) => setTechStack(e.target.value)}
                  className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
                />
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as "Beginner" | "Intermediate" | "Advanced")}
                  className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <input
                  type="url"
                  placeholder="ZIP / GitHub Link (https://...)"
                  value={zipUrl}
                  onChange={(e) => setZipUrl(e.target.value)}
                  className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
                />
                <input
                  type="url"
                  placeholder="PPT File Link (https://...)"
                  value={pptUrl}
                  onChange={(e) => setPptUrl(e.target.value)}
                  className="bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
                />
                <textarea
                  rows={3}
                  placeholder="Paste Viva Questions & Answers here..."
                  value={reportUrl}
                  onChange={(e) => setReportUrl(e.target.value)}
                  className="md:col-span-2 bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
                />
                <textarea
                  rows={2}
                  placeholder="Short Description"
                  value={shortDesc}
                  onChange={(e) => setShortDesc(e.target.value)}
                  className="md:col-span-2 bg-[#0E1117] border border-[#2A3141] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF7A3D]"
                />
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#FF7A3D] hover:bg-[#f26b2d] text-white text-sm font-semibold px-6 py-2.5 rounded-xl"
                  >
                    <Plus className="w-4 h-4" />
                    Publish Project
                  </button>
                </div>
              </form>
            </div>

            <div className="bg-[#171B24] border border-[#2A3141] rounded-2xl p-6 overflow-x-auto">
              <h2 className="font-heading text-xl font-bold text-white mb-4">
                All Projects ({projects.length})
              </h2>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#2A3141] text-gray-400 text-xs uppercase">
                    <th className="py-3 pr-4">Title</th>
                    <th className="py-3 pr-4">Category</th>
                    <th className="py-3 pr-4">Price</th>
                    <th className="py-3 pr-4">Downloads</th>
                    <th className="py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2A3141]">
                  {projects.map((p) => (
                    <tr key={p.id} className="text-gray-200">
                      <td className="py-3 pr-4 font-medium text-white">{p.title}</td>
                      <td className="py-3 pr-4 text-gray-400">{p.category}</td>
                      <td className="py-3 pr-4">₹{p.discount_price ?? p.price}</td>
                      <td className="py-3 pr-4">{p.downloads}</td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => handleDeleteProject(p.id)}
                          className="inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300 px-2.5 py-1 rounded-lg hover:bg-red-500/10"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
