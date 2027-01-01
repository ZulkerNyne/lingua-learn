"use client";

import { useState } from "react";
import { Download } from "lucide-react";

interface ProfileFormProps {
  user: {
    name: string;
    email: string;
    phone: string | null;
    gender: string | null;
    dateOfBirth: Date | null;
  };
}

function calculateAge(dob: Date): number {
  const today = new Date();
  let age = today.getFullYear() - new Date(dob).getFullYear();
  const m = today.getMonth() - new Date(dob).getMonth();
  if (m < 0 || (m === 0 && today.getDate() < new Date(dob).getDate())) age--;
  return age;
}

export default function ProfileForm({ user }: ProfileFormProps) {
  const [editing, setEditing] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone || "");
  const [gender, setGender] = useState(user.gender || "");
  const [dateOfBirth, setDateOfBirth] = useState(
    user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split("T")[0] : ""
  );

  async function downloadMyData() {
    setDownloading(true);
    try {
      const res = await fetch("/api/export-data");
      if (!res.ok) return;
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = res.headers.get("content-disposition")?.split("filename=")[1]?.replace(/"/g, "") || "my-data.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  }

  const inputClass =
    "w-full border border-[#E4E4E7] px-3 py-2.5 text-xs focus:ring-1 focus:ring-[#09090B] focus:outline-none transition";

  if (!editing) {
    const age = user.dateOfBirth ? calculateAge(user.dateOfBirth) : null;
    return (
      <div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-xs">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA] mb-1">Phone</div>
            <div className="text-[#09090B] font-medium">{user.phone || "\u2014"}</div>
          </div>
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA] mb-1">Gender</div>
            <div className="text-[#09090B] font-medium">{user.gender || "\u2014"}</div>
          </div>
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA] mb-1">Age</div>
            <div className="text-[#09090B] font-medium">{age !== null ? `${age} years` : "\u2014"}</div>
          </div>
        </div>
        <div className="flex gap-2 mt-5">
          <button onClick={() => setEditing(true)}
            className="px-4 py-2 bg-[#09090B] text-white text-xs font-semibold hover:bg-[#27272A] transition">
            Edit Profile
          </button>
          <button onClick={downloadMyData} disabled={downloading}
            className="px-4 py-2 border border-[#E4E4E7] text-[#71717A] text-xs font-semibold hover:bg-[#FAFAFA] transition flex items-center gap-1.5 disabled:opacity-50">
            <Download className="w-3.5 h-3.5" strokeWidth={1.75} />
            {downloading ? "Downloading..." : "Export Data"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={async (e) => {
      e.preventDefault();
      await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, gender, dateOfBirth: dateOfBirth || null }),
      });
      setEditing(false);
      window.location.reload();
    }} className="space-y-3">
      <div>
        <label className="block text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA] mb-1">Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label className="block text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA] mb-1">Phone Number</label>
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 234 567 8900" className={inputClass} />
      </div>
      <div>
        <label className="block text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA] mb-1">Gender</label>
        <select value={gender} onChange={(e) => setGender(e.target.value)} className={inputClass}>
          <option value="">Select...</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Prefer not to say</option>
        </select>
      </div>
      <div>
        <label className="block text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA] mb-1">Date of Birth</label>
        <input type="date" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} className={inputClass} />
      </div>
      <div className="flex gap-2 pt-2">
        <button type="submit" className="flex-1 bg-[#09090B] text-white py-2.5 text-xs font-semibold hover:bg-[#27272A] transition">
          Save Changes
        </button>
        <button type="button" onClick={() => setEditing(false)}
          className="flex-1 border border-[#E4E4E7] py-2.5 text-xs font-medium text-[#71717A] hover:bg-[#FAFAFA] transition">
          Cancel
        </button>
      </div>
    </form>
  );
}
