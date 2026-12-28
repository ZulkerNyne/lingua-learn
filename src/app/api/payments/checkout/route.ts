import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { stripe } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { courseId } = await request.json();
  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  if (course.price === 0) {
    await prisma.enrollment.create({
      data: { userId: user.id, courseId },
    });
    return NextResponse.json({ free: true });
  }

  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: course.title,
            description: course.description,
          },
          unit_amount: course.price,
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${request.nextUrl.origin}/dashboard?payment=success`,
    cancel_url: `${request.nextUrl.origin}/courses/${courseId}?payment=cancelled`,
    metadata: { userId: user.id, courseId },
  });

  await prisma.payment.create({
    data: {
      userId: user.id,
      stripeSessionId: session.id,
      amount: course.price,
      description: `Enrollment: ${course.title}`,
    },
  });

  return NextResponse.json({ url: session.url });
}
