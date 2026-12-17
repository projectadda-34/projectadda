import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "internship-settings.json");

function readFee(): number {
  try {
    if (!fs.existsSync(FILE_PATH)) return 499;
    const raw = fs.readFileSync(FILE_PATH, "utf-8");
    const parsed = JSON.parse(raw);
    const fee = Number(parsed?.fee);
    return !Number.isNaN(fee) && fee > 0 ? fee : 499;
  } catch {
    return 499;
  }
}

function writeFee(fee: number) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(FILE_PATH, JSON.stringify({ fee }, null, 2), "utf-8");
}

export async function GET() {
  return NextResponse.json({ fee: readFee() });
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const fee = Number(body.fee);
    if (Number.isNaN(fee) || fee <= 0) {
      return NextResponse.json({ error: "Invalid fee amount." }, { status: 400 });
    }
    writeFee(fee);
    return NextResponse.json({ success: true, fee });
  } catch {
    return NextResponse.json({ error: "Failed to update fee." }, { status: 500 });
  }
}

