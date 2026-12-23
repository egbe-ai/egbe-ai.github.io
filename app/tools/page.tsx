import { getMetadata, JsonLd, siteUrl } from "../../lib/site";
import { catalogPath, tools } from "../../lib/tools";

export const metadata = getMetadata({
  path: catalogPath,
  title: "Free marketing tools for founders | Egbe",
  description:
    "Plan a Google Ads budget, check free trial payback or scan your product page to choose your next growth experiment.",
});

function BudgetPreview() {
  return (
    <div className="preview budget">
      <div className="sample">
        <span>Example · $30 test limit</span>
        <strong>
          $22.72 <small>for clicks</small>
        </strong>
        <div className="split" />
        <span>$5 setup · $2.28 fee</span>
      </div>
    </div>
  );
}

function TrialPreview() {
  return (
    <div className="preview trial">
      <div className="sample">
        <span>Example · $60 ad cost</span>
        <strong>
          $60 <small>after fees</small>
        </strong>
        <div className="split" />
        <span>$80 received · $20 in fees</span>
      </div>
    </div>
  );
}

function ScanPreview() {
  return (
    <div className="preview scan">
      <div className="sample">
        <span>Growth Scan</span>
        {["Your market", "Your buyers", "Your page", "A test to start with"].map((item, i) => (
          <div className="scan-row" key={item}>
            <span>0{i + 1}</span> {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Catalog() {
  return (
    <div className="catalog">
      <JsonLd
        value={{
          "@type": "ItemList",
          itemListElement: tools.map((tool, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: tool.title,
            url: new URL(tool.href, siteUrl).href,
          })),
        }}
      />
      <h1>
        Free marketing tools<span>.</span>
      </h1>
      <p>Plan a test, check what it earned or find ways to improve your product page.</p>
      <div className="cards">
        {tools.map((tool) => (
          <a className="card" href={tool.href} key={tool.href}>
            {tool.preview === "budget" ? (
              <BudgetPreview />
            ) : tool.preview === "trial" ? (
              <TrialPreview />
            ) : (
              <ScanPreview />
            )}
            <h2>{tool.title}</h2>
            <p>{tool.description}</p>
            <span className="action">
              {tool.action} <span aria-hidden="true">{tool.href.startsWith("/") ? "→" : "↗"}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
