export const instant = false;
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import ProfileForm from "./ProfileForm";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-zinc-900">Profile</h1>
        <p className="text-sm text-zinc-500 mt-1">Manage your account settings</p>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-[#40BF93] via-[#2dd4a0] to-[#10B981] relative">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-2 right-10 w-20 h-20 border-2 border-white/30 rounded-full" />
            <div className="absolute bottom-0 right-32 w-12 h-12 border-2 border-white/20 rounded-full" />
          </div>
        </div>
        <div className="px-6 pb-6">
          <div className="flex items-end gap-4 -mt-10 mb-6">
            <div className="w-20 h-20 bg-zinc-900 rounded-2xl flex items-center justify-center text-[#40BF93] text-3xl font-bold border-4 border-white shadow-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="pb-1">
              <h2 className="text-xl font-extrabold text-zinc-900">{user.name}</h2>
              <p className="text-sm text-zinc-500">{user.email}</p>
            </div>
          </div>
          <ProfileForm user={user} />
        </div>
      </div>
    </div>
  );
}
