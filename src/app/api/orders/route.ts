import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "orders.json");

export interface OrderItem {
  id: string;
  email: string;
  name: string;
  projectTitle: string;
  projectSlug: string;
  amount: number;
  paymentId: string;
  createdAt: string;
}

function readOrders(): OrderItem[] {
  try {
    if (!fs.existsSync(FILE_PATH)) return [];
    const raw = fs.readFileSync(FILE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeOrders(items: OrderItem[]) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(FILE_PATH, JSON.stringify(items, null, 2), "utf-8");
}

export async function GET() {
  const orders = readOrders();
  return NextResponse.json({ orders });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const name = String(body.name || "Student").trim();
    const projectTitle = String(body.projectTitle || "").trim();
    const projectSlug = String(body.projectSlug || "").trim();
    const amount = Number(body.amount || 0);
    const paymentId = String(body.paymentId || "").trim();

    if (!email || !projectTitle) {
      return NextResponse.json(
        { error: "Email and projectTitle are required." },
        { status: 400 }
      );
    }

    const orders = readOrders();
    const newOrder: OrderItem = {
      id: Date.now().toString(),
      email,
      name,
      projectTitle,
      projectSlug,
      amount,
      paymentId,
      createdAt: new Date().toISOString(),
    };

    orders.unshift(newOrder);
    writeOrders(orders);

    return NextResponse.json({ success: true, order: newOrder });
  } catch {
    return NextResponse.json({ error: "Failed to save order." }, { status: 500 });
  }
}
