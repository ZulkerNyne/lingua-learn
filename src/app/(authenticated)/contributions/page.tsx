export const instant = false;

import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import ContributionsClient from "./ContributionsClient";

export default async function ContributionsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const contributions = await prisma.contribution.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  const now = new Date();
  const hasThisMonth = contributions.some(
    (c) => c.status === "COMPLETED" && c.month === now.getMonth() + 1 && c.year === now.getFullYear()
  );

  return (
    <ContributionsClient
      contributions={JSON.parse(JSON.stringify(contributions))}
      hasThisMonth={hasThisMonth}
    />
  );
}
