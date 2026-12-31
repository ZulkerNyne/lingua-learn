export const instant = false;

import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import AssignmentsAdmin from "./AssignmentsAdmin";

export default async function AdminAssignmentsPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/dashboard");

  const [assignments, courses] = await Promise.all([
    prisma.assignment.findMany({
      take: 100,
      include: {
        course: { select: { id: true, title: true } },
        _count: { select: { submissions: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.course.findMany({
      select: { id: true, title: true },
      orderBy: { title: "asc" },
    }),
  ]);

  return (
    <AssignmentsAdmin
      assignments={JSON.parse(JSON.stringify(assignments))}
      courses={JSON.parse(JSON.stringify(courses))}
    />
  );
}
