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
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone || "");
  const [gender, setGender] = useState(user.gender || "");
  const [dateOfBirth, setDateOfBirth] = useState(
    user.dateOfBirth ? new Date(user.dateOfBirth).toISOString().split("T")[0] : ""
  );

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
        <button onClick={() => setEditing(true)}
          className="mt-6 px-6 py-2.5 bg-zinc-900 text-white rounded-lg text-sm font-semibold hover:bg-zinc-800 transition">
          Edit Profile
        </button>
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
