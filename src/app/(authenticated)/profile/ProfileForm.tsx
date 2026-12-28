"use client";

import { useState } from "react";

interface ProfileFormProps {
  user: {
    name: string;
    email: string;
    nationality: string | null;
    language: string | null;
    phone: string | null;
    dateOfBirth: Date | null;
  };
}

export default function ProfileForm({ user }: ProfileFormProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [nationality, setNationality] = useState(user.nationality || "");
  const [language, setLanguage] = useState(user.language || "");
  const [phone, setPhone] = useState(user.phone || "");

  const inputClass =
    "w-full px-4 py-2.5 bg-[#f8fafc] border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#c8961e]/30 focus:border-[#c8961e] outline-none transition text-sm";

  if (!editing) {
    return (
      <div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          {[
            { label: "Email", value: user.email },
            { label: "Nationality", value: user.nationality || "—" },
            { label: "Language", value: user.language || "—" },
            { label: "Phone", value: user.phone || "—" },
            {
              label: "Date of Birth",
              value: user.dateOfBirth
                ? new Date(user.dateOfBirth).toLocaleDateString()
                : "—",
            },
          ].map((field) => (
            <div key={field.label} className="py-2">
              <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">
                {field.label}
              </div>
              <div className="text-[#1a2332] font-medium">{field.value}</div>
            </div>
          ))}
        </div>
        <button
          onClick={() => setEditing(true)}
          className="mt-5 px-5 py-2 bg-[#c8961e] text-white rounded-lg text-sm font-medium hover:bg-[#a67c17] transition"
        >
          Edit Profile
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await fetch("/api/auth/me", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, nationality, language, phone }),
        });
        setEditing(false);
        window.location.reload();
      }}
      className="space-y-4"
    >
      <div>
        <label className="block text-sm font-medium text-[#1a2332] mb-1.5">Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#1a2332] mb-1.5">Nationality</label>
        <input type="text" value={nationality} onChange={(e) => setNationality(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#1a2332] mb-1.5">Language</label>
        <input type="text" value={language} onChange={(e) => setLanguage(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#1a2332] mb-1.5">Phone</label>
        <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
      </div>
      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 bg-[#c8961e] text-white py-2.5 rounded-lg text-sm font-medium hover:bg-[#a67c17] transition"
        >
          Save Changes
        </button>
        <button
          type="button"
          onClick={() => setEditing(false)}
          className="flex-1 border border-gray-200 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
