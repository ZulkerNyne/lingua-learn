export const instant = false;

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2024-12-18.acacia" as Stripe.LatestApiVersion,
});

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { id: payload.userId } });

  const where: Record<string, unknown> = {};
  if (user?.role !== "ADMIN") {
    where.userId = payload.userId;
  }

  const contributions = await prisma.contribution.findMany({
    where,
    include: { user: { select: { id: true, name: true, email: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(contributions);
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { amount } = body;

  if (!amount || amount < 1) {
    return NextResponse.json({ error: "Please enter an amount of at least $1" }, { status: 400 });
  }

  const now = new Date();

  try {
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Voluntary Monthly Contribution",
              description: "Support the Muallimah for assignment checking and feedback",
            },
            unit_amount: Math.round(amount * 100),
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${req.headers.get("origin") || "http://localhost:3000"}/contributions?success=true`,
      cancel_url: `${req.headers.get("origin") || "http://localhost:3000"}/contributions?canceled=true`,
      metadata: {
        userId: payload.userId,
        type: "contribution",
        month: String(now.getMonth() + 1),
        year: String(now.getFullYear()),
      },
    });

    await prisma.contribution.create({
      data: {
        userId: payload.userId,
        amount: Math.round(amount * 100),
        stripeSessionId: session.id,
        month: now.getMonth() + 1,
        year: now.getFullYear(),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch {
    return NextResponse.json({ error: "Payment session creation failed" }, { status: 500 });
  }
}
