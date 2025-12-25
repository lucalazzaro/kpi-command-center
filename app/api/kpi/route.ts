import { NextRequest, NextResponse } from "next/server";
import { generateSyntheticDailyData } from "@/lib/simulate";
import { computeDashboard } from "@/lib/metrics";
import { Area, Channel, Horizon } from "@/lib/types";



function parseHorizon(v: string | null): Horizon {
  if (v === "7") return 7;
  if (v === "30") return 30;
  if (v === "90") return 90;
  return 30;
}

function parseArea(v: string | null): Area | "All" {
  if (v === "EU" || v === "NA" || v === "APAC") return v;
  return "All";
}

function parseChannel(v: string | null): Channel | "All" {
  if (v === "Email" || v === "Chat" || v === "Phone") return v;
  return "All";
}

function parseDelta(v: string | null): number {
  const n = Number(v ?? "0");
  if (Number.isNaN(n)) return 0;
  return Math.max(-0.3, Math.min(0.3, n));
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const horizon = parseHorizon(searchParams.get("horizon"));
  const area = parseArea(searchParams.get("area"));
  const channel = parseChannel(searchParams.get("channel"));

  const ticketVolumeDelta = parseDelta(searchParams.get("ticketDelta"));
  const marketingBudgetDelta = parseDelta(searchParams.get("mktDelta"));

  // stable seed (varies with filters) so the demo feels consistent
  const seed =
    1000 +
    horizon * 10 +
    (area === "All" ? 1 : area.charCodeAt(0)) +
    (channel === "All" ? 2 : channel.charCodeAt(0));

  const rows = generateSyntheticDailyData({
    horizon,
    area,
    channel,
    scenario: { ticketVolumeDelta, marketingBudgetDelta },
    seed,
  });

  const dashboard = computeDashboard(rows, { horizon });

  return NextResponse.json({
    meta: { horizon, area, channel, scenario: { ticketVolumeDelta, marketingBudgetDelta } },
    ...dashboard,
  });
}
