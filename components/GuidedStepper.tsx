"use client";

import { StepKey } from "@/lib/types";

const steps: Array<{ key: StepKey; label: string }> = [
  { key: "overview", label: "Overview" },
  { key: "customer", label: "Customer" },
  { key: "sales", label: "Sales" },
  { key: "marketing", label: "Marketing" },
  { key: "actions", label: "Actions" },
];

export function GuidedStepper({
  step,
  onChange,
}: {
  step: StepKey;
  onChange: (s: StepKey) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {steps.map((s) => {
        const active = s.key === step;
        return (
          <button
            key={s.key}
            onClick={() => onChange(s.key)}
            className={[
              "px-3 py-2 rounded-xl border text-sm",
              active
                ? "bg-black text-white border-black"
                : "bg-white text-black border-gray-200 hover:border-gray-400",
            ].join(" ")}
          >
            {s.label}
          </button>
        );
      })}
    </div>
  );
}
