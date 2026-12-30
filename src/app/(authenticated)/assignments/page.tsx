export const instant = false;

import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import AssignmentsClient from "./AssignmentsClient";

export default async function AssignmentsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const assignments = await prisma.assignment.findMany({
    where: { isActive: true },
    include: {
      course: { select: { id: true, title: true } },
      submissions: {
        where: { userId: user.id },
        select: { id: true, status: true, submittedAt: true, feedback: true, grade: true, type: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const hasActiveContribution = await prisma.contribution.findFirst({
    where: {
      userId: user.id,
      status: "COMPLETED",
      month: new Date().getMonth() + 1,
      year: new Date().getFullYear(),
    },
  });

  return (
    <AssignmentsClient
      assignments={JSON.parse(JSON.stringify(assignments))}
      hasContribution={!!hasActiveContribution}
      userRole={user.role}
    />
  );
}
