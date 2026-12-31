"use client";

import { useState } from "react";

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
    "w-full px-4 py-2.5 border border-zinc-200 rounded-lg focus:ring-2 focus:ring-[#40BF93]/20 focus:border-[#40BF93] outline-none transition text-sm";

  if (!editing) {
    const age = user.dateOfBirth ? calculateAge(user.dateOfBirth) : null;
    return (
      <div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-5 text-sm">
          <div>
            <div className="text-xs text-zinc-400 uppercase tracking-wider mb-1">Phone</div>
            <div className="text-zinc-900 font-medium">{user.phone || "—"}</div>
          </div>
          <div>
            <div className="text-xs text-zinc-400 uppercase tracking-wider mb-1">Gender</div>
            <div className="text-zinc-900 font-medium">{user.gender || "—"}</div>
          </div>
          <div>
            <div className="text-xs text-zinc-400 uppercase tracking-wider mb-1">Age</div>
            <div className="text-zinc-900 font-medium">{age !== null ? `${age} years` : "—"}</div>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={() => setEditing(true)}
            className="px-6 py-2.5 bg-zinc-900 text-white rounded-lg text-sm font-semibold hover:bg-zinc-800 transition">
            Edit Profile
          </button>
          <button onClick={downloadMyData} disabled={downloading}
            className="px-6 py-2.5 border border-zinc-200 text-zinc-700 rounded-lg text-sm font-semibold hover:bg-zinc-50 transition flex items-center gap-2 disabled:opacity-50">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {downloading ? "Downloading..." : "Download My Data"}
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
    }} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-zinc-700 mb-1.5">Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-700 mb-1.5">Phone Number</label>
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 234 567 8900" className={inputClass} />
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-700 mb-1.5">Gender</label>
        <select value={gender} onChange={(e) => setGender(e.target.value)} className={inputClass}>
          <option value="">Select...</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Prefer not to say</option>
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-700 mb-1.5">Date of Birth</label>
        <input type="date" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} className={inputClass} />
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" className="flex-1 bg-zinc-900 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-zinc-800 transition">
          Save Changes
        </button>
        <button type="button" onClick={() => setEditing(false)}
          className="flex-1 border border-zinc-200 py-2.5 rounded-lg text-sm font-medium text-zinc-500 hover:bg-zinc-50 transition">
          Cancel
        </button>
      </div>
    </form>
  );
}
