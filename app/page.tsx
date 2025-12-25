"use client";

import { useEffect, useMemo, useState } from "react";
import { ApiResponse, Area, Channel, Horizon, StepKey } from "../lib/types";
import { FiltersBar } from "../components/FiltersBar";
import { GuidedStepper } from "../components/GuidedStepper";
import { DashboardShell } from "../components/DashboardShell";



function buildUrl(params: {
  horizon: Horizon;
  area: Area | "All";
  channel: Channel | "All";
  ticketDelta: number;
  mktDelta: number;
}) {
  const sp = new URLSearchParams();
  sp.set("horizon", String(params.horizon));
  sp.set("area", params.area);
  sp.set("channel", params.channel);
  sp.set("ticketDelta", String(params.ticketDelta));
  sp.set("mktDelta", String(params.mktDelta));
  return `/api/kpi?${sp.toString()}`;
}

export default function Page() {
  const [horizon, setHorizon] = useState<Horizon>(30);
  const [area, setArea] = useState<Area | "All">("All");
  const [channel, setChannel] = useState<Channel | "All">("All");
  const [ticketDelta, setTicketDelta] = useState<number>(0);
  const [mktDelta, setMktDelta] = useState<number>(0);
  const [step, setStep] = useState<StepKey>("overview");

  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const url = useMemo(
    () => buildUrl({ horizon, area, channel, ticketDelta, mktDelta }),
    [horizon, area, channel, ticketDelta, mktDelta]
  );

  useEffect(() => {
    let alive = true;
    setLoading(true);

    fetch(url)
      .then((r) => r.json())
      .then((j: ApiResponse) => {
        if (!alive) return;
        setData(j);
        setLoading(false);
      })
      .catch(() => {
        if (!alive) return;
        setData(null);
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [url]);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
        <header className="space-y-3">
          <div className="text-3xl font-semibold">KPI Command Center</div>
          <div className="text-gray-700">
            A cross-channel dashboard that shows whether the business is healthy — and what may happen over the next 7 days.
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <GuidedStepper step={step} onChange={setStep} />
            <button
              onClick={() => setStep("overview")}
              className="rounded-2xl border px-4 py-2 text-sm bg-white hover:border-gray-400"
            >
              Reset view
            </button>
          </div>
        </header>

        <div className="rounded-3xl border p-5 bg-white shadow-sm">
        <div className="text-sm text-gray-500">Why this demo exists</div>
        <div className="text-gray-700 mt-2">
          Many teams track dozens of KPIs but still struggle to understand
          <strong> what actually matters today</strong> and
          <strong> what will likely break next</strong>.
          <br />
          This dashboard shows how a small, explainable ML layer can turn raw metrics
          into early signals and concrete actions.
        </div>
        </div>

        <FiltersBar
          horizon={horizon}
          area={area}
          channel={channel}
          ticketDelta={ticketDelta}
          mktDelta={mktDelta}
          onChange={(next) => {
            if (next.horizon !== undefined) setHorizon(next.horizon);
            if (next.area !== undefined) setArea(next.area);
            if (next.channel !== undefined) setChannel(next.channel);
            if (next.ticketDelta !== undefined) setTicketDelta(next.ticketDelta);
            if (next.mktDelta !== undefined) setMktDelta(next.mktDelta);
          }}
        />

        {loading && (
          <div className="rounded-3xl border p-6 bg-white shadow-sm">
            <div className="text-gray-600">Loading…</div>
            <div className="mt-3 h-3 w-2/3 bg-gray-200 rounded-full" />
            <div className="mt-2 h-3 w-1/2 bg-gray-200 rounded-full" />
          </div>
        )}

        {!loading && !data && (
          <div className="rounded-3xl border p-6 bg-white shadow-sm">
            <div className="text-red-700">Failed to load data.</div>
          </div>
        )}

        {!loading && data && <DashboardShell data={data} step={step} onStepChange={setStep} />}

        <footer className="text-xs text-gray-500 pt-6">
          This demo uses synthetic data and simplified models.
          In real systems, data quality, delayed effects and human judgment remain critical.
        </footer>
      </div>
    </main>
  );
}
