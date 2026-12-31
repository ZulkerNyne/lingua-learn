"use client";

import { useState } from "react";
import { Heart, CheckCircle, Clock, DollarSign } from "lucide-react";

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
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-pink-100 flex items-center justify-center mx-auto mb-4">
          <Heart className="w-8 h-8 text-pink-600" />
        </div>
        <h1 className="text-2xl font-extrabold text-zinc-900">Voluntary Monthly Contribution</h1>
        <p className="text-zinc-500 mt-2 max-w-md mx-auto">
          Support the Muallimah by contributing whatever you can afford. Your contribution helps
          compensate her for the time spent checking and providing feedback on your assignments.
        </p>
      </div>

      {hasThisMonth ? (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center mb-8">
          <CheckCircle className="w-10 h-10 text-green-600 mx-auto mb-3" />
          <h2 className="text-lg font-bold text-green-900">Thank You!</h2>
          <p className="text-sm text-green-700 mt-1">
            You&apos;ve already contributed this month. JazakAllahu Khairan for your support!
            You can submit assignments and receive feedback.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-semibold text-zinc-900 mb-4">Make a Contribution</h2>
          <p className="text-sm text-zinc-500 mb-4">
            There is no fixed amount — contribute whatever you can comfortably afford.
            This unlocks assignment submission and feedback for the current month.
          </p>

          <div className="flex gap-2 mb-4">
            {presetAmounts.map((preset) => (
              <button
                key={preset}
                onClick={() => setAmount(String(preset))}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${
                  amount === String(preset)
                    ? "bg-zinc-900 text-white"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}
              >
                ${preset}
              </button>
            ))}
          </div>

          <div className="relative mb-4">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
            <input
              type="number"
              min="1"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter custom amount"
              className="w-full border border-zinc-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-[#40BF93]/20 focus:border-[#40BF93] focus:outline-none transition"
            />
          </div>

          {error && <p className="text-sm text-red-600 mb-3">{error}</p>}

          <button
            onClick={handleContribute}
            disabled={loading}
            className="w-full bg-zinc-900 hover:bg-zinc-800 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50"
          >
            {loading ? "Processing..." : "Contribute via Stripe"}
          </button>
        </div>
      )}

      {contributions.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 mb-4">Your Contribution History</h2>
          <div className="space-y-3">
            {contributions.map((c) => (
              <div key={c.id} className="bg-white border border-zinc-200 border-l-4 border-l-pink-400 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {c.status === "COMPLETED" ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <Clock className="w-5 h-5 text-zinc-400" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">
                      {monthNames[c.month - 1]} {c.year}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-zinc-900">${(c.amount / 100).toFixed(2)}</p>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 border-l-2 ${
                      c.status === "COMPLETED"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-500"
                        : "bg-zinc-50 text-zinc-500 border-zinc-400"
                    }`}
                  >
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
