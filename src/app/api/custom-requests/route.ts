import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "custom-requests.json");

interface CustomRequest {
  id: string;
  topic: string;
  phone: string;
  createdAt: string;
}

function readRequests(): CustomRequest[] {
  try {
    if (!fs.existsSync(FILE_PATH)) return [];
    const raw = fs.readFileSync(FILE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeRequests(items: CustomRequest[]) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(FILE_PATH, JSON.stringify(items, null, 2), "utf-8");
}

export async function GET() {
  const requests = readRequests();
  return NextResponse.json({ requests });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const topic = String(body.topic || "").trim();
    const phone = String(body.phone || "").trim();

    if (!topic || !phone) {
      return NextResponse.json(
        { error: "Topic and WhatsApp number are required." },
        { status: 400 }
      );
    }

    const requests = readRequests();
    const newItem: CustomRequest = {
      id: Date.now().toString(),
      topic,
      phone,
      createdAt: new Date().toISOString(),
    };

    requests.unshift(newItem);
    writeRequests(requests);

    return NextResponse.json({ success: true, request: newItem });
  } catch {
    return NextResponse.json({ error: "Failed to save request." }, { status: 500 });
  }
}
