export const instant = false;

import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import SubmissionsAdmin from "./SubmissionsAdmin";

export default async function AdminSubmissionsPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/dashboard");

  const submissions = await prisma.submission.findMany({
    take: 100,
    include: {
      assignment: { include: { course: { select: { id: true, title: true } } } },
      user: { select: { id: true, name: true, email: true } },
    },
    orderBy: { submittedAt: "desc" },
  });

  return (
    <SubmissionsAdmin
      submissions={JSON.parse(JSON.stringify(submissions))}
    />
  );
}
