export const instant = false;
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import ProfileForm from "./ProfileForm";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <div className="max-w-[600px]">
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-[#09090B] tracking-tight">Settings</h1>
        <p className="text-xs text-[#71717A] mt-0.5">Manage your account</p>
      </div>

      <div className="bg-white border border-[#E4E4E7] p-5">
        <div className="flex items-center gap-3 mb-5 pb-5 border-b border-[#F4F4F5]">
          <div className="w-11 h-11 bg-[#F4F4F5] flex items-center justify-center text-[#71717A] text-sm font-semibold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#09090B]">{user.name}</h2>
            <p className="text-[11px] text-[#A1A1AA]">{user.email}</p>
          </div>
        </div>
        <ProfileForm user={user} />
      </div>
    </div>
  );
}
