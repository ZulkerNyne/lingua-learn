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

  if (!editing) {
    return (
      <div>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Email</span>
            <span>{user.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Nationality</span>
            <span>{user.nationality || "—"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Language</span>
            <span>{user.language || "—"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Phone</span>
            <span>{user.phone || "—"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Date of Birth</span>
            <span>
              {user.dateOfBirth
                ? new Date(user.dateOfBirth).toLocaleDateString()
                : "—"}
            </span>
          </div>
        </div>
        <button
          onClick={() => setEditing(true)}
          className="mt-4 w-full bg-[#d4a017] text-white py-2.5 rounded-lg font-medium hover:bg-[#b8860b] transition"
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
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4a017] focus:border-transparent outline-none"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nationality
        </label>
        <input
          type="text"
          value={nationality}
          onChange={(e) => setNationality(e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4a017] focus:border-transparent outline-none"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Language
        </label>
        <input
          type="text"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4a017] focus:border-transparent outline-none"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Phone
        </label>
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#d4a017] focus:border-transparent outline-none"
        />
      </div>
      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 bg-[#d4a017] text-white py-2.5 rounded-lg font-medium hover:bg-[#b8860b] transition"
        >
          Save
        </button>
        <button
          type="button"
          onClick={() => setEditing(false)}
          className="flex-1 border border-gray-300 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
