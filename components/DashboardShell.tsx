"use client";

import { ApiResponse, StepKey } from "@/lib/types";
import { KpiCard } from "./KpiCard";
import { ForecastChart } from "./ForecastChart";
import { DriversBox } from "./DriversBox";

export function DashboardShell({
  data,
  step,
  onStepChange,
}: {
  data: ApiResponse;
  step: StepKey;
  onStepChange: (s: StepKey) => void;
}) {
  const { score } = data;

  const scoreBadge =
    score.label === "OK"
      ? "bg-green-50 text-green-800 border-green-200"
      : score.label === "WATCH"
      ? "bg-yellow-50 text-yellow-800 border-yellow-200"
      : "bg-red-50 text-red-800 border-red-200";

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border p-6 bg-white shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-sm text-gray-500">Overall status</div>
            <div className="text-3xl font-semibold mt-1">{score.value}/100</div>
            <div className="text-gray-700 mt-1">{score.message}</div>
            <div className="text-sm text-gray-600 mt-2">
              <span className="font-semibold text-gray-700">Main signal:</span> {score.mainSignal}
            </div>

          </div>
          <div className={`px-4 py-2 rounded-full border text-sm ${scoreBadge}`}>{score.label}</div>
        </div>
      </div>

      {step === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <KpiCard block={data.overview.customer} onOpen={() => onStepChange("customer")} />
          <KpiCard block={data.overview.sales} onOpen={() => onStepChange("sales")} />
          <KpiCard block={data.overview.marketing} onOpen={() => onStepChange("marketing")} />
        </div>
      )}

      {step === "customer" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <ForecastChart data={data.customer.forecast} />
          <DriversBox drivers={data.customer.drivers} />
        </div>
      )}

      {step === "sales" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-3xl border p-5 bg-white shadow-sm">
            <div className="text-sm text-gray-500">Sales today</div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border p-3">
                <div className="text-xs text-gray-500">New contacts</div>
                <div className="text-2xl font-semibold mt-1">{data.sales.kpis.newContacts}</div>
              </div>
              <div className="rounded-2xl border p-3">
                <div className="text-xs text-gray-500">Conversion</div>
                <div className="text-2xl font-semibold mt-1">{Math.round(data.sales.kpis.conversionRate * 100)}%</div>
              </div>
            </div>
          </div>
          <DriversBox drivers={data.sales.drivers} />
        </div>
      )}

      {step === "marketing" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-3xl border p-5 bg-white shadow-sm">
            <div className="text-sm text-gray-500">Marketing today</div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border p-3">
                <div className="text-xs text-gray-500">Active promos</div>
                <div className="text-2xl font-semibold mt-1">{data.marketing.kpis.promosActive}</div>
              </div>
              <div className="rounded-2xl border p-3">
                <div className="text-xs text-gray-500">Promo uplift</div>
                <div className="text-2xl font-semibold mt-1">{Math.round(data.marketing.kpis.promoLift * 100)}%</div>
              </div>
            </div>
          </div>
          <DriversBox drivers={data.marketing.drivers} />
        </div>
      )}

      {step === "actions" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {data.actions.items.map((a, i) => (
            <div key={i} className="rounded-3xl border p-5 bg-white shadow-sm">
              <div className="text-sm text-gray-500">Impact: {a.impact}</div>
              <div className="text-xl font-semibold mt-2">{a.title}</div>
              <div className="text-sm text-gray-700 mt-2">{a.why}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
