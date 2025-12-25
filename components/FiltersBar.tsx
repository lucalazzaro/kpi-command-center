"use client";

import { Area, Channel, Horizon } from "@/lib/types";

export function FiltersBar({
  horizon,
  area,
  channel,
  ticketDelta,
  mktDelta,
  onChange,
}: {
  horizon: Horizon;
  area: Area | "All";
  channel: Channel | "All";
  ticketDelta: number;
  mktDelta: number;
  onChange: (
    next: Partial<{
      horizon: Horizon;
      area: Area | "All";
      channel: Channel | "All";
      ticketDelta: number;
      mktDelta: number;
    }>
  ) => void;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
      <div className="rounded-2xl border p-3">
        <div className="text-xs text-gray-500">Time window</div>
        <select
          className="mt-1 w-full border rounded-xl px-3 py-2"
          value={String(horizon)}
          onChange={(e) => onChange({ horizon: Number(e.target.value) as Horizon })}
        >
          <option value="7">7 days</option>
          <option value="30">30 days</option>
          <option value="90">90 days</option>
        </select>
      </div>

      <div className="rounded-2xl border p-3">
        <div className="text-xs text-gray-500">Region</div>
        <select
          className="mt-1 w-full border rounded-xl px-3 py-2"
          value={area}
          onChange={(e) => onChange({ area: e.target.value as any })}
        >
          <option value="All">All</option>
          <option value="EU">EU</option>
          <option value="NA">NA</option>
          <option value="APAC">APAC</option>
        </select>
      </div>

      <div className="rounded-2xl border p-3">
        <div className="text-xs text-gray-500">Channel</div>
        <select
          className="mt-1 w-full border rounded-xl px-3 py-2"
          value={channel}
          onChange={(e) => onChange({ channel: e.target.value as any })}
        >
          <option value="All">All</option>
          <option value="Email">Email</option>
          <option value="Chat">Chat</option>
          <option value="Phone">Phone</option>
        </select>
      </div>

      <div className="rounded-2xl border p-3">
        <div className="text-xs text-gray-500">Scenario: ticket volume</div>
        <input
          className="mt-2 w-full"
          type="range"
          min={-0.3}
          max={0.3}
          step={0.05}
          value={ticketDelta}
          onChange={(e) => onChange({ ticketDelta: Number(e.target.value) })}
        />
        <div className="text-xs text-gray-600 mt-1">
          {ticketDelta >= 0 ? "+" : ""}
          {Math.round(ticketDelta * 100)}%
        </div>
      </div>

      <div className="rounded-2xl border p-3">
        <div className="text-xs text-gray-500">Scenario: marketing push</div>
        <input
          className="mt-2 w-full"
          type="range"
          min={-0.3}
          max={0.3}
          step={0.05}
          value={mktDelta}
          onChange={(e) => onChange({ mktDelta: Number(e.target.value) })}
        />
        <div className="text-xs text-gray-600 mt-1">
          {mktDelta >= 0 ? "+" : ""}
          {Math.round(mktDelta * 100)}%
        </div>
      </div>
    </div>
  );
}
