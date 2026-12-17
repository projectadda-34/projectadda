import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "internship-tasks.json");

const DEFAULT_TASKS: Record<string, string[]> = {
  "Full-Stack Web Development Intern": [
    "Week 1: Project Setup, Next.js / React UI Wireframe & Routing",
    "Week 2: REST API, Authentication & Supabase Database Integration",
    "Week 3: Testing, Deployment on Vercel & Documentation",
  ],
  "AI / ML & Data Science Intern": [
    "Week 1: Dataset Collection, Cleaning & Exploratory Data Analysis",
    "Week 2: Model Training, Evaluation & Hyperparameter Tuning",
    "Week 3: FastAPI / Streamlit UI Integration & Final Report",
  ],
  "Android App Development Intern": [
    "Week 1: App Architecture, Kotlin/Flutter UI Screens & Navigation",
    "Week 2: Firebase / REST API Integration & Local Storage",
    "Week 3: APK Build, Testing & Play Store Readiness",
  ],
};

function readTasks(): Record<string, string[]> {
  try {
    if (!fs.existsSync(FILE_PATH)) return DEFAULT_TASKS;
    const raw = fs.readFileSync(FILE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null ? { ...DEFAULT_TASKS, ...parsed } : DEFAULT_TASKS;
  } catch {
    return DEFAULT_TASKS;
  }
}

function writeTasks(tasks: Record<string, string[]>) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(FILE_PATH, JSON.stringify(tasks, null, 2), "utf-8");
}

export async function GET() {
  const tasks = readTasks();
  return NextResponse.json({ tasks });
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const role = String(body.role || "").trim();
    const items = Array.isArray(body.tasks)
      ? body.tasks.map((t: unknown) => String(t).trim()).filter(Boolean)
      : [];

    if (!role) {
      return NextResponse.json({ error: "Role is required." }, { status: 400 });
    }

    const allTasks = readTasks();
    allTasks[role] = items;
    writeTasks(allTasks);

    return NextResponse.json({ success: true, tasks: allTasks });
  } catch {
    return NextResponse.json({ error: "Failed to save tasks." }, { status: 500 });
  }
}
