export type Area = "EU" | "NA" | "APAC";
export type Channel = "Email" | "Chat" | "Phone";
export type Horizon = 7 | 30 | 90;

export type StepKey = "overview" | "customer" | "sales" | "marketing" | "actions";

export type DailyRow = {
  date: string; // YYYY-MM-DD
  area: Area;
  channel: Channel;

  // Customer Ops
  tickets: number;
  onTimeRate: number; // 0..1
  satisfaction: number; // 0..100

  // Sales
  newContacts: number;
  conversionRate: number; // 0..1

  // Marketing
  promosActive: number;
  promoLift: number; // -0.1..0.3
};

export type ForecastPoint = {
  date: string;
  baseline: number; // predicted satisfaction
  gb: number;       // predicted satisfaction (simulated "gradient boosting")
};

export type Drivers = {
  summary: string;
  bullets: string[];
};

export type KpiBlock = {
  title: string;
  primaryLabel: string;
  primaryValue: string;
  secondaryLabel?: string;
  secondaryValue?: string;
  trendLabel: string;
  trendValue: string; // e.g. "+3%" "-2%"
  status: "ok" | "warn" | "risk";
  drivers: Drivers;
};

export type ApiResponse = {
  meta: {
    horizon: Horizon;
    area: Area | "All";
    channel: Channel | "All";
    scenario: {
      ticketVolumeDelta: number; // -0.3..+0.3
      marketingBudgetDelta: number; // -0.3..+0.3
    };
  };

  score: {
  value: number;
  label: "OK" | "WATCH" | "RISK";
  message: string;
  mainSignal: string;
};


  overview: {
    customer: KpiBlock;
    sales: KpiBlock;
    marketing: KpiBlock;
  };

  customer: {
    kpis: { satisfaction: number; onTimeRate: number; tickets: number };
    forecast: ForecastPoint[];
    drivers: Drivers;
  };

  sales: {
    kpis: { newContacts: number; conversionRate: number };
    drivers: Drivers;
  };

  marketing: {
    kpis: { promosActive: number; promoLift: number };
    drivers: Drivers;
  };

  actions: {
    items: Array<{
      title: string;
      impact: "High" | "Medium" | "Low";
      why: string;
    }>;
  };
};
