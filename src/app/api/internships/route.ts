import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "internships.json");

export interface InternshipApplication {
  id: string;
  email: string;
  name: string;
  role: string;
  status: "pending" | "approved";
  createdAt: string;
}

function readApps(): InternshipApplication[] {
  try {
    if (!fs.existsSync(FILE_PATH)) return [];
    const raw = fs.readFileSync(FILE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeApps(items: InternshipApplication[]) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(FILE_PATH, JSON.stringify(items, null, 2), "utf-8");
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email")?.toLowerCase();
  const apps = readApps();

  if (email) {
    const match = apps.find((a) => a.email.toLowerCase() === email);
    return NextResponse.json({ application: match || null });
  }

  return NextResponse.json({ applications: apps });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const name = String(body.name || "Student").trim();
    const role = String(body.role || "Internship").trim();

    if (!email) {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }

    const apps = readApps();
    const existing = apps.find((a) => a.email.toLowerCase() === email);
    if (existing) {
      return NextResponse.json({ success: true, application: existing });
    }

    const newApp: InternshipApplication = {
      id: Date.now().toString(),
      email,
      name,
      role,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    apps.unshift(newApp);
    writeApps(apps);

    return NextResponse.json({ success: true, application: newApp });
  } catch {
    return NextResponse.json({ error: "Failed to save application." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    const status = body.status === "approved" ? "approved" : "pending";

    const apps = readApps();
    const idx = apps.findIndex((a) => a.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Application not found." }, { status: 404 });
    }

    apps[idx].status = status;
    writeApps(apps);

    return NextResponse.json({ success: true, application: apps[idx] });
  } catch {
    return NextResponse.json({ error: "Failed to update application." }, { status: 500 });
  }
}
