import { NextResponse } from "next/server";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { amount, projectId, projectTitle } = await req.json();
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        {
          error:
            "Razorpay keys not configured. Add NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local.",
        },
        { status: 503 }
      );
    }

    let verifiedAmount = Number(amount);

    // Server-side price validation against Supabase if projectId is provided
    if (isSupabaseConfigured && supabase && projectId) {
      const { data: proj } = await supabase
        .from("projects")
        .select("price, discount_price")
        .eq("id", projectId)
        .single();

      if (proj) {
        const realPrice = proj.discount_price ?? proj.price;
        const minAllowed = Math.max(realPrice - 300, 99);
        if (!Number.isFinite(verifiedAmount) || verifiedAmount < minAllowed) {
          verifiedAmount = minAllowed;
        }
      }
    }

    const amountInPaise = Math.max(Math.round(verifiedAmount * 100), 100);
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

    const res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency: "INR",
        receipt: `proj_${projectId || "order"}_${Date.now()}`.slice(0, 40),
        notes: {
          projectId: String(projectId || ""),
          projectTitle: String(projectTitle || ""),
        },
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json(
        { error: data?.error?.description || "Failed to create Razorpay order" },
        { status: res.status }
      );
    }

    return NextResponse.json({
      orderId: data.id,
      amount: data.amount,
      currency: data.currency,
      keyId,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Server error" },
      { status: 500 }
    );
  }
}
