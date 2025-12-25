"use client";

import { Drivers } from "@/lib/types";

export function DriversBox({ drivers }: { drivers: Drivers }) {
  return (
    <div className="rounded-3xl border p-5 bg-white shadow-sm">
      <div className="text-sm text-gray-500">{drivers.summary}</div>
      <ul className="mt-3 text-sm text-gray-700 list-disc pl-5 space-y-2">
        {drivers.bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}
