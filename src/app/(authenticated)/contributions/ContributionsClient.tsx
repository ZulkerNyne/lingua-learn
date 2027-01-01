"use client";

import { useState } from "react";
import { Heart, CheckCircle, Clock } from "lucide-react";

interface Contribution {
  id: string;
  amount: number;
  status: string;
  month: number;
  year: number;
  createdAt: string;
}

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function ContributionsClient({
  contributions,
  hasThisMonth,
}: {
  contributions: Contribution[];
  hasThisMonth: boolean;
}) {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleContribute = async () => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount < 1) {
      setError("Please enter an amount of at least $1");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contributions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: numAmount }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Something went wrong");
      }
    } catch {
      setError("Failed to create payment session");
    } finally {
      setLoading(false);
    }
  };

  const presetAmounts = [5, 10, 25, 50];

  return (
    <div className="max-w-[700px]">
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-[#09090B] tracking-tight">Contributions</h1>
        <p className="text-xs text-[#71717A] mt-0.5">Support the Muallimah with a voluntary monthly contribution</p>
      </div>

      {hasThisMonth ? (
        <div className="bg-[#F0FDF4] border border-[#BBF7D0] p-5 mb-6 flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" strokeWidth={1.75} />
          <div>
            <h2 className="text-sm font-semibold text-[#09090B]">JazakAllahu Khairan</h2>
            <p className="text-xs text-[#71717A] mt-0.5">
              You have contributed this month. You can submit assignments and receive feedback.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#E4E4E7] p-5 mb-6">
          <h2 className="text-sm font-semibold text-[#09090B] mb-1">Make a Contribution</h2>
          <p className="text-xs text-[#71717A] mb-4">
            There is no fixed amount. Contribute whatever you can comfortably afford.
            This unlocks assignment submission and feedback for the current month.
          </p>

          <div className="flex gap-2 mb-3">
            {presetAmounts.map((preset) => (
              <button key={preset} onClick={() => setAmount(String(preset))}
                className={`flex-1 py-2 text-xs font-semibold transition border ${
                  amount === String(preset)
                    ? "bg-[#09090B] text-white border-[#09090B]"
                    : "bg-white text-[#71717A] border-[#E4E4E7] hover:border-[#09090B]"
                }`}>
                ${preset}
              </button>
            ))}
          </div>

          <div className="relative mb-3">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#A1A1AA]">$</span>
            <input type="number" min="1" step="0.01" value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Custom amount"
              className="w-full border border-[#E4E4E7] pl-7 pr-4 py-2.5 text-xs focus:ring-1 focus:ring-[#09090B] focus:outline-none transition" />
          </div>

          {error && <p className="text-xs text-[#EF4444] mb-3">{error}</p>}

          <button onClick={handleContribute} disabled={loading}
            className="w-full bg-[#09090B] hover:bg-[#27272A] text-white py-2.5 text-xs font-semibold transition disabled:opacity-50">
            {loading ? "Processing..." : "Contribute via Stripe"}
          </button>
        </div>
      )}

      {contributions.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-[#09090B] mb-3">History</h2>
          <div className="bg-white border border-[#E4E4E7] divide-y divide-[#F4F4F5]">
            {contributions.map((c) => (
              <div key={c.id} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {c.status === "COMPLETED" ? (
                    <CheckCircle className="w-4 h-4 text-[#0D9488]" strokeWidth={1.75} />
                  ) : (
                    <Clock className="w-4 h-4 text-[#A1A1AA]" strokeWidth={1.75} />
                  )}
                  <div>
                    <p className="text-xs font-semibold text-[#09090B]">{monthNames[c.month - 1]} {c.year}</p>
                    <p className="text-[11px] text-[#A1A1AA]">{new Date(c.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right flex items-center gap-3">
                  <span className="text-xs font-semibold text-[#09090B] tabular-nums">${(c.amount / 100).toFixed(2)}</span>
                  <span className={`text-[10px] font-medium uppercase tracking-wider px-1.5 py-0.5 ${
                    c.status === "COMPLETED" ? "bg-[#F0FDF4] text-[#15803D]" : "bg-[#F4F4F5] text-[#71717A]"
                  }`}>
                    {c.status === "COMPLETED" ? "Paid" : "Pending"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
