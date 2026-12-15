import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PlanTimeline } from "./plan-timeline";

export const planSlug = "one-plan-100-codex-runs";
export const media = "/blog-media/" + planSlug;

// These two numerical tables are copied from Egbe Labs. A blank rating is inapplicable.
function table(file: string) {
  const text = readFileSync(join(process.cwd(), "public", media, file), "utf8");
  const [header, ...lines] = text.trimEnd().split(/\r?\n/);
  const fields = header.split("\t");
  return lines.map(line => {
    const cells = line.split("\t");
    if (cells.length !== fields.length) throw new Error("Missing fields in " + file);
    return Object.fromEntries(fields.map((key, i) => [key, cells[i]])) as Record<string, string>;
  });
}

const criteria = [
  ["learning_goal", "Learning goal"],
  ["progression_feedback", "Progression and feedback"],
  ["transfer_assessment", "Transfer to a new setting"],
  ["coherence_readability", "Coherence and readability"],
  ["first_release_scope", "First release scope"],
  ["feasibility_acceptance", "Feasibility and acceptance"],
];

export function getPlanFigures() {
  const rows = table("by-draft.tsv");
  const scores = table("scores.tsv");
  if (rows.length !== 101 || rows.some((row, i) => Number(row.run) !== i)) {
    throw new Error("Expected drafts 0 through 100 in order");
  }
  const repeats = rows.filter(row => row.status === "failed").map(row => Number(row.run));
  const growth = (key: string) => Number(rows[100][key]) - Number(rows[20][key]);
  const sections = ["Implementation", "Practice, Dictionary, and Audio", "Route and learning material", "Purpose", "Progress"]
    .map(name => ({ name, count: growth(name) }))
    .sort((a, b) => b.count - a.count);
  const total = growth("words");
  const signed = new Intl.NumberFormat("en-US", { signDisplay: "exceptZero" });
  if (sections.reduce((sum, section) => sum + section.count, 0) !== total) {
    throw new Error("Section word counts do not reconcile");
  }
  return {
    ratings: (
      <figure className="planning-chart">
        <figcaption>Plan length and ratings over 100 runs</figcaption>
        <PlanTimeline kind="length" repeats={repeats} words={rows.map(row => Number(row.words))} />
        <table className="planning-scores">
          <caption>Codex ratings at each review, from 0 to 4</caption>
          <thead><tr><th scope="col">Draft</th>{scores.map(s => <th scope="col" key={s.draft}>{s.draft}</th>)}</tr></thead>
          <tbody>{criteria.map(([key, label]) => (
            <tr key={key}>
              <th scope="row">{label}</th>
              {scores.map(s => <td key={s.draft} data-score={s[key]}>{s[key] || "—"}</td>)}
            </tr>
          ))}</tbody>
        </table>
        <p>One Codex reviewer rated ten drafts and knew their order. A dash means the criterion didn’t apply.</p>
        <p><a href={media + "/growth-and-ratings.png"}>Full-size figure</a> · <a href={media + "/scores.tsv"} download>Ratings (TSV)</a> · <a href={media + "/runs.tsv"} download>All runs (TSV)</a></p>
      </figure>
    ),
    sections: (
      <figure className="planning-chart">
        <figcaption>Where the extra {total.toLocaleString("en-US")} words went</figcaption>
        <ul className="plan-bars">
          {sections.map(({ name, count }) => (
            <li key={name}>
              <span>{name}</span>
              <span><strong>+{count.toLocaleString("en-US")}</strong> · {(100 * count / total).toFixed(1)}%</span>
              <span className="plan-bar" aria-hidden="true" style={{ width: (100 * count / sections[0].count) + "%" }} />
            </li>
          ))}
        </ul>
        <p>Each section’s share of the net increase in words from draft 20 to draft 100.</p>
        <p><a href={media + "/section-growth.png"}>Full-size figure</a> · <a href={media + "/by-draft.tsv"} download>Section counts (TSV)</a></p>
      </figure>
    ),
    versions: (
      <figure className="planning-chart">
        <figcaption>How often did the plan mention earlier versions?</figcaption>
        <PlanTimeline kind="mentions" repeats={repeats} flagged={rows.map(r => Number(r.flagged))} sentences={rows.map(r => Number(r.prose_sentences))} />
        <p>The lower chart adjusts for the length of each draft by dividing matches by all prose sentences.</p>
        <p><a href={media + "/version-mentions.png"}>Full-size figure</a> · <a href={media + "/version-rules.tsv"} download>Search counts (TSV)</a> · <a href={media + "/reviewed-matches.tsv"} download>All 98 labels (TSV)</a></p>
      </figure>
    ),
    cuts: (
      <table className="plan-cuts">
        <caption>All four reductions by word count</caption>
        <thead><tr><th scope="col">Run</th><th scope="col">Words</th><th scope="col">Matches</th></tr></thead>
        <tbody>{rows.filter(row => Number(row.net_words) < 0).map(row => (
          <tr key={row.run}>
            <th scope="row">{row.run}</th>
            <td>{signed.format(Number(row.net_words))}</td>
            <td>{signed.format(Number(row.net_flagged))}</td>
          </tr>
        ))}</tbody>
      </table>
    ),
  };
}
