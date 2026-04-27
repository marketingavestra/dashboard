"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  label: string;
  value: number | string;
  prefix?: string;
  suffix?: string;
  change?: string;
  changeType?: "up" | "down" | "warn";
  sub?: string;
  animate?: boolean;
}

function useCounter(target: number, active: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1800;
    const start = performance.now();

    function update(now: number) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }, [target, active]);

  return value;
}

export default function KPICard({
  label,
  value,
  prefix = "",
  suffix = "",
  change,
  changeType = "up",
  sub,
  animate = false,
}: Props) {
  const isNumeric = typeof value === "number";
  const count = useCounter(isNumeric ? value : 0, animate && isNumeric);
  const displayed = isNumeric
    ? `${prefix}${count.toLocaleString("pt-BR")}${suffix}`
    : `${prefix}${value}${suffix}`;

  return (
    <div className="kpi">
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{displayed}</div>
      {change && (
        <div className={`kpi-change ${changeType}`}>{change}</div>
      )}
      {sub && <div className="kpi-sub">{sub}</div>}
    </div>
  );
}
