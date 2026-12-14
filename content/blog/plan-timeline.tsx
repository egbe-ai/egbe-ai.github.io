"use client";

import { useState } from "react";

type Series = {
  label: string;
  values: number[];
  ticks: number[];
  unit?: "%";
};

const number = new Intl.NumberFormat("en-US");

function Plot({ series, draft }: { series: Series; draft: number }) {
  const { values, ticks, label, unit } = series;
  const max = ticks[ticks.length - 1];
  const height = (value: number) => value * 100 / max;
  const points = values.map((value, i) => i + "," + (100 - height(value))).join(" ");
  const format = (v: number) => unit ? v.toFixed(2) + unit : number.format(v);
  return (
    <div className="plan-plot" role="img" aria-label={label + " at draft " + draft + " is " + format(values[draft])}>
      <div className="plan-plot-header"><span>{label}</span><strong>{format(values[draft])}</strong></div>
      <div className="plan-plot-field">
        {ticks.map(tick => (
          <span key={tick} className="plan-gridline" style={{ bottom: height(tick) + "%" }}>
            <span>{tick >= 1000 ? tick / 1000 + "k" : tick}{unit}</span>
          </span>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={points} fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="plan-marker" style={{ left: draft + "%" }}>
          <span style={{ bottom: height(values[draft]) + "%" }} />
        </span>
        {[0, 20, 40, 60, 80, 100].map(tick => <span className="plan-tick" key={tick} style={{ left: tick + "%" }}>{tick}</span>)}
      </div>
    </div>
  );
}

type TimelineProps =
  | { kind: "length"; words: number[] }
  | { kind: "mentions"; flagged: number[]; sentences: number[] };

export function PlanTimeline(props: TimelineProps & { repeats: number[] }) {
  const [draft, setDraft] = useState(props.kind === "length" ? 57 : 61);
  const repeat = props.repeats.includes(draft) ? "Same as draft " + (draft - 1) : "";
  const series: Series[] = [];
  let detail: string;
  if (props.kind === "length") {
    const { words } = props;
    series.push({ label: "Words in the plan", values: words, ticks: [0, 15000, 30000, 45000, 60000] });
    const delta = draft ? words[draft] - words[draft - 1] : 0;
    detail = !draft ? "Starting plan" : repeat || number.format(Math.abs(delta)) + (delta < 0 ? " words shorter" : " words longer");
  } else {
    const { flagged, sentences } = props;
    series.push({ label: "Sentences flagged", values: flagged, ticks: [0, 25, 50, 75, 100] });
    series.push({
      label: "Share of prose sentences", unit: "%", ticks: [0, 1, 2, 3, 4, 5],
      values: flagged.map((count, i) => 100 * count / sentences[i]),
    });
    detail = flagged[draft] + " of " + number.format(sentences[draft]) + " sentences" + (repeat ? " · " + repeat : "");
  }
  return (
    <div className="plan-timeline">
      {series.map(item => <Plot key={item.label} series={item} draft={draft} />)}
      <label className="plan-selector">
        <span><strong>Draft {draft}</strong><span>{detail}</span></span>
        <input type="range" min="0" max="100" step="1" value={draft}
          aria-label={props.kind === "length" ? "Draft for plan length" : "Draft for version mentions"}
          aria-valuetext={"Draft " + draft + ", " + series.map(item => item.label + " " + number.format(item.values[draft]) + (item.unit ?? "")).join(", ") + ", " + detail}
          onChange={event => setDraft(event.currentTarget.valueAsNumber)} />
      </label>
    </div>
  );
}
