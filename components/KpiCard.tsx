"use client";

import { KpiBlock } from "@/lib/types";

function pill(status: KpiBlock["status"]) {
  if (status === "ok") return "OK";
  if (status === "warn") return "Watch";
  return "Risk";
}

export function KpiCard({ block, onOpen }: { block: KpiBlock; onOpen?: () => void }) {
  const badge =
    block.status === "ok"
      ? "bg-green-50 text-green-800 border-green-200"
      : block.status === "warn"
      ? "bg-yellow-50 text-yellow-800 border-yellow-200"
      : "bg-red-50 text-red-800 border-red-200";

  return (
    <div className="rounded-3xl border p-5 bg-white shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm text-gray-500">{block.title}</div>
          <div className="mt-1 text-2xl font-semibold">{block.primaryValue}</div>
          <div className="text-sm text-gray-600">{block.primaryLabel}</div>
        </div>

        <div className={`px-3 py-1 rounded-full border text-xs ${badge}`}>{pill(block.status)}</div>
      </div>

      {block.secondaryLabel && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border p-3">
            <div className="text-xs text-gray-500">{block.secondaryLabel}</div>
            <div className="text-lg font-semibold mt-1">{block.secondaryValue}</div>
          </div>
          <div className="rounded-2xl border p-3">
            <div className="text-xs text-gray-500">{block.trendLabel}</div>
            <div className="text-lg font-semibold mt-1">{block.trendValue}</div>
          </div>
        </div>
      )}

      <div className="mt-4 rounded-2xl border p-3">
        <div className="text-xs text-gray-500">{block.drivers.summary}</div>
        <ul className="mt-2 text-sm text-gray-700 list-disc pl-5 space-y-1">
          {block.drivers.bullets.slice(0, 2).map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>

      {onOpen && (
        <button
          onClick={onOpen}
          className="mt-4 w-full rounded-2xl border px-4 py-2 text-sm hover:border-gray-400"
        >
          {block.title === "Customer"
            ? "Why customers are stable"
            : block.title === "Sales"
            ? "Why sales are slowing"
            : "Why promos matter here"}
        </button>

      )}
    </div>
  );
}
