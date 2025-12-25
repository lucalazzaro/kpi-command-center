import { Area, Channel, DailyRow, Horizon } from "./types";

function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fmtDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function pick<T>(rand: () => number, arr: T[]) {
  return arr[Math.floor(rand() * arr.length)];
}

export function generateSyntheticDailyData(params: {
  horizon: Horizon;
  area: Area | "All";
  channel: Channel | "All";
  scenario: { ticketVolumeDelta: number; marketingBudgetDelta: number };
  seed?: number;
}): DailyRow[] {
  const { horizon, scenario } = params;
  const seed = params.seed ?? 12345;
  const rand = mulberry32(seed);

  const areas: Area[] = ["EU", "NA", "APAC"];
  const channels: Channel[] = ["Email", "Chat", "Phone"];

  const area = params.area === "All" ? pick(rand, areas) : params.area;
  const channel = params.channel === "All" ? pick(rand, channels) : params.channel;

  const today = new Date();
  const rows: DailyRow[] = [];

  for (let i = horizon - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);

    // light seasonality
    const weekly = Math.sin((2 * Math.PI * (horizon - i)) / 7) * 0.05;

    const baseTickets = 80 + Math.floor(rand() * 40); // 80..120
    const tickets = Math.floor(baseTickets * (1 + scenario.ticketVolumeDelta + weekly));

    const promosActive = clamp(Math.floor(2 + rand() * 4 + scenario.marketingBudgetDelta * 3), 0, 9);
    const promoLift = clamp(-0.03 + rand() * 0.18 + scenario.marketingBudgetDelta * 0.12, -0.1, 0.3);

    const onTimeRate = clamp(0.92 - (tickets - 90) * 0.0015 - rand() * 0.03, 0.7, 0.98);

    const satisfaction = clamp(
      78 + (onTimeRate - 0.85) * 120 + promoLift * 25 - (tickets - 90) * 0.05 + rand() * 3,
      40,
      98
    );

    const newContacts = clamp(Math.floor(35 + rand() * 30 + promoLift * 90), 5, 200);
    const conversionRate = clamp(0.18 + (satisfaction - 75) * 0.002 + rand() * 0.03, 0.05, 0.45);

    rows.push({
      date: fmtDate(d),
      area,
      channel,
      tickets,
      onTimeRate,
      satisfaction,
      newContacts,
      conversionRate,
      promosActive,
      promoLift,
    });
  }

  return rows;
}
