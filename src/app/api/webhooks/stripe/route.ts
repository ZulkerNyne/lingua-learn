import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { stripe } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature")!;

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const metadata = session.metadata as Record<string, string>;

    if (metadata.type === "contribution") {
      await prisma.contribution.updateMany({
        where: { stripeSessionId: session.id },
        data: { status: "COMPLETED" },
      });
    } else if (metadata.userId && metadata.courseId) {
      await prisma.payment.update({
        where: { stripeSessionId: session.id },
        data: { status: "COMPLETED" },
      });

      await prisma.enrollment.upsert({
        where: { userId_courseId: { userId: metadata.userId, courseId: metadata.courseId } },
        create: { userId: metadata.userId, courseId: metadata.courseId },
        update: {},
      });
    }
  }

  return NextResponse.json({ received: true });
}
