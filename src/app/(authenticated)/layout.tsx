export const instant = false;

import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import Sidebar from "@/components/Sidebar";

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <Sidebar user={user} />
      <main className="lg:pl-60 pt-14 lg:pt-0 min-h-screen flex flex-col">
        <div className="p-6 lg:p-8 flex-1">{children}</div>
        <footer className="lg:pl-0 py-4 px-6 lg:px-8 text-center border-t border-[#E4E4E7]">
          <p className="text-[11px] text-[#A1A1AA]">Designed and developed by <span className="font-medium text-[#71717A]">ZulkerNyne</span></p>
        </footer>
      </main>
    </div>
  );
}
