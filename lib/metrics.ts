import { DailyRow, Drivers, ForecastPoint, Horizon } from "./types";

function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}

function avg(xs: number[]) {
  if (!xs.length) return 0;
  return xs.reduce((a, b) => a + b, 0) / xs.length;
}

function pct(n: number) {
  return `${Math.round(n * 100)}%`;
}

function fmt(n: number) {
  return `${Math.round(n)}`;
}

function trendPercent(current: number, prev: number) {
  if (prev === 0) return "+0%";
  const t = (current - prev) / prev;
  const sign = t >= 0 ? "+" : "";
  return `${sign}${Math.round(t * 100)}%`;
}

function statusFromScore(s: number): "ok" | "warn" | "risk" {
  if (s >= 75) return "ok";
  if (s >= 60) return "warn";
  return "risk";
}

export function computeDashboard(rows: DailyRow[], _params: { horizon: Horizon }) {
  const last = rows[rows.length - 1];
  const prevWindow = rows.slice(Math.max(0, rows.length - 14), Math.max(0, rows.length - 7));
  const currWindow = rows.slice(Math.max(0, rows.length - 7));

  const satNow = avg(currWindow.map(r => r.satisfaction));
  const satPrev = avg(prevWindow.map(r => r.satisfaction));

  const onTimeNow = avg(currWindow.map(r => r.onTimeRate));
  const ticketsNow = avg(currWindow.map(r => r.tickets));

  const leadsNow = avg(currWindow.map(r => r.newContacts));
  const leadsPrev = avg(prevWindow.map(r => r.newContacts));

  const convNow = avg(currWindow.map(r => r.conversionRate));
  const convPrev = avg(prevWindow.map(r => r.conversionRate));

  const promoNow = avg(currWindow.map(r => r.promoLift));
  const promoPrev = avg(prevWindow.map(r => r.promoLift));

  const promosActiveNow = avg(currWindow.map(r => r.promosActive));

  // Overall score: simple + readable
  const score =
    satNow * 0.55 +
    (onTimeNow * 100) * 0.25 +
    clamp(100 - (ticketsNow - 90) * 0.6, 40, 100) * 0.10 +
    clamp(leadsNow, 0, 120) * 0.10;

  const scoreValue = clamp(Math.round(score), 0, 100);
  const scoreLabel = scoreValue >= 75 ? "OK" : scoreValue >= 60 ? "WATCH" : "RISK";
  const scoreMessage =
    scoreLabel === "OK"
      ? "Things look stable."
      : scoreLabel === "WATCH"
      ? "Early warning signs are showing up."
      : "Intervention needed: this trend can hurt customer retention and revenue.";

  const customerDrivers: Drivers = {
    summary: "What is driving Customer right now",
    bullets: [
      onTimeNow < 0.85 ? "Too many late responses." : "Response timeliness is holding up.",
      ticketsNow > 105 ? "Ticket volume is high: the team is under pressure." : "Ticket volume is manageable.",
      satNow < 75 ? "Satisfaction is below the comfort zone." : "Customer satisfaction is in a healthy range.",
    ],
  };

  const salesDrivers: Drivers = {
    summary: "What is driving Sales right now",
    bullets: [
      leadsNow < 40 ? "Not enough new contacts coming in." : "Inbound flow is decent.",
      convNow < 0.18 ? "Conversion is low: follow-up timing/quality needs work." : "Conversion looks normal.",
      satNow < 75 ? "Lower customer sentiment makes selling harder." : "Customer health supports sales.",
    ],
  };

  const marketingDrivers: Drivers = {
    summary: "What is driving Marketing right now",
    bullets: [
      promosActiveNow < 2 ? "Not many promotions running: low momentum." : "Promotions are active: there is motion.",
      promoNow < 0.03 ? "Promotions are not creating enough interest." : "Promotions are helping.",
      leadsNow < 40 ? "Marketing impact isn't reaching Sales." : "Marketing impact is reaching Sales.",
    ],
  };

  // 7-day forecast: baseline vs "gb"
  const forecast: ForecastPoint[] = [];
  const baseline = satNow;
  const adj =
    (onTimeNow - 0.88) * 12 +
    (promoNow - 0.04) * 40 -
    (ticketsNow - 95) * 0.05;

  for (let i = 1; i <= 7; i++) {
    const [y, m, day] = last.date.split("-").map(Number);
    const dt = new Date(y, m - 1, day);
    dt.setDate(dt.getDate() + i);
    const yyyy = dt.getFullYear();
    const mm = String(dt.getMonth() + 1).padStart(2, "0");
    const dd = String(dt.getDate()).padStart(2, "0");
    const date = `${yyyy}-${mm}-${dd}`;

    const drift = (i / 7) * 0.8;

    forecast.push({
      date,
      baseline: clamp(baseline - drift, 40, 98),
      gb: clamp(baseline + adj - drift, 40, 98),
    });
  }

  const customerScore = satNow * 0.7 + onTimeNow * 100 * 0.3;
  const salesScore = clamp(leadsNow, 0, 120) * 0.5 + convNow * 100 * 0.5;
  const marketingScore = clamp((promoNow + 0.02) * 1000, 0, 100) * 0.6 + promosActiveNow * 6;

  const mainSignal =
  salesScore < 60 && customerScore >= 75
    ? "Sales is weakening despite a stable customer experience."
    : marketingScore < 60 && salesScore < 70
    ? "Marketing impact is fading and pipeline may slow next."
    : customerScore < 65
    ? "Customer experience is deteriorating and can hit retention."
    : "No major cross-channel imbalance detected.";


  return {
  score: {
    value: scoreValue,
    label: scoreLabel as any,
    message: scoreMessage,
    mainSignal,
  },
  overview: {
      customer: {
        title: "Customer",
        primaryLabel: "Customer happiness",
        primaryValue: `${Math.round(satNow)}/100`,
        secondaryLabel: "On-time responses",
        secondaryValue: pct(onTimeNow),
        trendLabel: "Last 7 days",
        trendValue: trendPercent(satNow, satPrev),
        status: statusFromScore(customerScore),
        drivers: customerDrivers,
      },
      sales: {
        title: "Sales",
        primaryLabel: "New contacts",
        primaryValue: fmt(leadsNow),
        secondaryLabel: "Conversion",
        secondaryValue: pct(convNow),
        trendLabel: "Last 7 days",
        trendValue: trendPercent(leadsNow, leadsPrev),
        status: statusFromScore(salesScore),
        drivers: salesDrivers,
      },
      marketing: {
        title: "Marketing",
        primaryLabel: "Promo uplift",
        primaryValue: `${Math.round(promoNow * 100)}%`,
        secondaryLabel: "Active promos",
        secondaryValue: fmt(promosActiveNow),
        trendLabel: "Last 7 days",
        trendValue: trendPercent(promoNow + 0.001, promoPrev + 0.001),
        status: statusFromScore(marketingScore),
        drivers: marketingDrivers,
      },
    },
    customer: {
      kpis: {
        satisfaction: Math.round(satNow),
        onTimeRate: onTimeNow,
        tickets: Math.round(ticketsNow),
      },
      forecast,
      drivers: customerDrivers,
    },
    sales: {
      kpis: {
        newContacts: Math.round(leadsNow),
        conversionRate: convNow,
      },
      drivers: salesDrivers,
    },
    marketing: {
      kpis: {
        promosActive: Math.round(promosActiveNow),
        promoLift: promoNow,
      },
      drivers: marketingDrivers,
    },
    actions: {
      items: [
        {
          title: "Reduce ticket backlog to recover timeliness",
          impact: "High",
          why: "When ticket volume spikes, response time slips and satisfaction drops.",
        },
        {
          title: "Improve follow-up quality for new contacts",
          impact: "Medium",
          why: "Low conversion is often follow-up timing and lead qualification, not just marketing.",
        },
        {
          title: "Shift budget toward promos that generate qualified contacts",
          impact: "Low",
          why: "More promos isn't better — the right promos are.",
        },
      ],
    },
  };
}
