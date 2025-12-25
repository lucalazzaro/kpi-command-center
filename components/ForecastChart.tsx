"use client";

import { ForecastPoint } from "@/lib/types";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export function ForecastChart({ data }: { data: ForecastPoint[] }) {
  return (
    <div className="rounded-3xl border p-5 bg-white shadow-sm">
      <div className="text-sm text-gray-500">Next 7 days</div>
      <div className="text-xl font-semibold mt-1">Predicted customer happiness</div>
      <div className="text-sm text-gray-600 mt-1">
        Baseline = simple estimate. Model = more sensitive estimate (simulated gradient boosting).
      </div>
      <div className="text-xs text-gray-500 mt-2">
          The model reacts more strongly to early changes in response time, ticket backlog and promotion effectiveness.
        </div>


      <div className="h-64 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis domain={[40, 100]} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Line type="monotone" dataKey="baseline" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="gb" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
