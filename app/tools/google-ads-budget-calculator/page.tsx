import Script from "next/script";
import { budgetTool, catalogPath } from "../../../lib/tools";
import { dashboardUrl, getMetadata } from "../../../lib/site";
import "./calculator.css";

export const metadata = getMetadata({
  path: budgetTool.href,
  title: "Google Ads budget calculator for a seven-day test | Egbe",
  description: budgetTool.description,
});

export default function Calculator() {
  return (
    <>
      <a className="backlink" href={catalogPath}>
        ← All tools
      </a>
      <div className="head">
        <div>
          <h1>{budgetTool.title}</h1>
          <p>Plan a seven-day test in USD. Edit the example or clear it to start with your own numbers.</p>
        </div>
        <div className="actions">
          <button id="reset" type="button">
            Reset example
          </button>
          <button id="clear" type="button">
            Clear all
          </button>
          <a id="jump" href="#inputs">
            Edit inputs ↓
          </a>
        </div>
      </div>
      <noscript>
        <style>{".calculator,.actions{display:none}"}</style>
        <p>Enable JavaScript for live calculations or use the worked example below.</p>
      </noscript>
      <div className="calculator">
        <section className="panel" id="inputs" tabIndex={-1} aria-label="Budget assumptions">
          <fieldset>
            <legend>
              <b>01</b>First sales
            </legend>
            <div className="fields">
              <label>
                Net payments
                <span className="box">
                  $<input id="sales" inputMode="decimal" defaultValue="120" autoComplete="off" />
                </span>
              </label>
              <label>
                Delivery costs
                <span className="box">
                  $<input id="costs" inputMode="decimal" defaultValue="50" autoComplete="off" />
                </span>
              </label>
              <label>
                First buyers
                <span className="box">
                  <input id="buyers" inputMode="numeric" defaultValue="5" autoComplete="off" />
                </span>
              </label>
            </div>
            <p className="tip">
              Enter totals for first orders on one plan, net of refunds and sales tax. Include processing,
              support and delivery for the full paid term.
            </p>
          </fieldset>
          <fieldset>
            <legend>
              <b>02</b>Risk limits
            </legend>
            <div className="fields">
              <label>
                Loss limit
                <span className="box">
                  $<input id="risk" inputMode="decimal" defaultValue="45" autoComplete="off" />
                </span>
              </label>
              <label>
                Reserve per sale
                <span className="box">
                  $<input id="reserve" inputMode="decimal" defaultValue="4" autoComplete="off" />
                </span>
              </label>
              <label>
                Sales to cover test
                <span className="box">
                  <input id="target" inputMode="numeric" defaultValue="3" autoComplete="off" />
                </span>
              </label>
            </div>
            <p className="tip">
              How much can you lose if nobody buys? Choose how many sales should cover the test. This is a
              risk rule, not a forecast.
            </p>
          </fieldset>
          <fieldset>
            <legend>
              <b>03</b>Setup &amp; billing
            </legend>
            <div className="fields">
              <label>
                Setup costs
                <span className="box">
                  $<input id="setup" inputMode="decimal" defaultValue="5" autoComplete="off" />
                </span>
              </label>
              <label>
                One-time fee
                <span className="box">
                  <input id="rate" inputMode="decimal" defaultValue="10" autoComplete="off" />%
                </span>
              </label>
              <label>
                Fee applies to
                <select id="base" autoComplete="off">
                  <option value="media">Ads only</option>
                  <option value="both">Ads + setup</option>
                  <option value="unknown">Unknown</option>
                </select>
              </label>
              <label className="full">
                Can you enforce a total campaign budget for the test dates?
                <select id="limit" autoComplete="off">
                  <option value="unknown">Not confirmed</option>
                  <option value="daily">Average daily budget only</option>
                  <option value="total">Total limit and dates confirmed</option>
                </select>
              </label>
            </div>
            <p className="tip">
              One fee rounded up to cents. Include all extra fixed costs once. For no fee, enter 0 and select
              Ads only. Leave unknown costs blank.
            </p>
          </fieldset>
          <div id="errors" hidden></div>
          <a id="back" href="#result">
            Review result ↑
          </a>
        </section>
        <aside aria-label="Budget breakdown">
          <section
            className="summary"
            id="result"
            tabIndex={-1}
            aria-live="polite"
            aria-atomic="true"
            aria-label="Live calculation"
          >
            <div className="row">
              <span className="caption" id="caption">
                Ad spend ceiling
              </span>
              <span id="badge">Draft only</span>
            </div>
            <output id="amount" aria-labelledby="caption">
              —
            </output>
            <p id="reason"></p>
            <p id="assumptions"></p>
            <div className="bar" aria-hidden="true">
              <i className="ad"></i>
              <i className="setup"></i>
              <i className="fee"></i>
            </div>
            <dl>
              <div>
                <dt>
                  <i className="dot ad"></i>Ad spend
                </dt>
                <dd id="media">—</dd>
              </div>
              <div>
                <dt>
                  <i className="dot setup"></i>Setup
                </dt>
                <dd id="fixed">—</dd>
              </div>
              <div>
                <dt>
                  <i className="dot fee"></i>One-time fee
                </dt>
                <dd id="charge">—</dd>
              </div>
              <div id="unused" hidden>
                <dt>Unused</dt>
                <dd id="slack">—</dd>
              </div>
              <div className="total">
                <dt>All-in limit</dt>
                <dd id="cap">—</dd>
              </div>
            </dl>
            <div id="check"></div>
            <button id="agent" type="button" aria-expanded="false" aria-controls="task">
              Show agent brief →
            </button>
            <div id="task" hidden>
              <small>Optional · Review before sharing. Select the brief to copy it manually.</small>
              <textarea id="brief" readOnly aria-label="Draft for your agent"></textarea>
            </div>
          </section>
        </aside>
      </div>
      <details className="notes">
        <summary>How the math works</summary>
        <p id="formula"></p>
        <ol>
          <li>
            Subtract costs and reserves from receipts. Divide by paying customers, multiply by target sales,
            then round down to cents. Take the smaller of this amount and the loss limit.
          </li>
          <li>
            Subtract setup and allow for one fee, rounded up once on its selected base. Check that one more
            cent of ad spend would exceed the limit.
          </li>
        </ol>
        <p>
          Use one currency and a flat rate from 0 to 100%. Exclude renewals. For tiered fees, multiple
          charges, unknown taxes or other unpriced costs, leave the fee blank and check billing first.
        </p>
      </details>

      <section className="method">
        <h2>Work it out by hand</h2>
        <p>
          Subtract delivery costs from net first payments. Divide by the number of buyers and subtract your
          reserve per sale. Multiply by the sales you require to cover the test, then round down to cents.
          Your total limit is the smaller of this amount and the loss you can afford.
        </p>
        <p>
          For example, ($120 − $50) ÷ 5 − $4 leaves $10 per sale. Three sales cover $30, below the $45 loss
          limit. After $5 setup you have $25 for clicks and fees.
        </p>
        <p>
          With one 10% fee on clicks, $22.72 in clicks plus a $2.28 fee rounded up and $5 setup costs $30. One
          more cent takes you to $30.01. If the fee also covers setup, the ceiling drops to $22.27 in clicks
          plus a $2.73 fee and $5 setup.
        </p>
        <p>
          Keep the campaign on hold if costs are missing, nothing remains or you can only set a daily average.
          Check the billing terms and the total limit for your dates.{" "}
          <a href="/blog/ai-agent-google-ads/#daily-vs-total">
            See why the daily average can exceed your plan.
          </a>
        </p>
        <p>
          <a href="https://github.com/egbe-ai/egbe-labs/tree/38ace1e3f860bc3c848a08c51e39ad9116e2addb/tools/google-ads-budget-calculator">
            View the method, code and tests in Egbe Labs
          </a>
        </p>
        <h2>Check your budget assumptions</h2>
        <h3 id="loss-limit-and-sales">I can afford to lose $100. Why does the calculator stop at $30?</h3>
        <p>
          Three sales can cover only $30 in this example. Change <strong>Loss limit</strong> from $45 to $100 and the <strong>All-in limit</strong> stays at $30. Try $20 instead. With $5 for setup and a 10% fee on ads only, the ad ceiling drops from $22.72 to $13.63. Use the loss limit you can actually afford.
        </p>
        <h3 id="buyers-on-different-plans">What if my first five buyers paid for different plans?</h3>
        <p>
          Use only the plan you’ll advertise. Suppose two annual buyers paid $90 in total and cost $36 to serve for the year. Three monthly buyers paid $30 in total and cost $14 to serve for the first month. For a monthly ad, enter $30 in <strong>Net payments</strong>, $14 in <strong>Delivery costs</strong> and 3 in <strong>First buyers</strong>. With a $4 reserve per sale, three sales cover just $4. That won’t cover $5 of setup. If you can’t separate the costs, leave that field blank.
        </p>
        <h3 id="two-separate-fees">Should I enter 5% if I pay that fee twice?</h3>
        <p>
          No. Leave <strong>One-time fee</strong> blank. Even doubling the rate can miss a cent. On $22.61 of ads, two 5% charges rounded up separately cost $1.14 each. One 10% charge rounded up costs $2.27. With $5 for setup, that’s $29.89 versus $29.88. Check what each fee applies to and how it rounds. Work out both charges separately before setting a budget.
        </p>
        <h2>Review the plan with your agent</h2>
        <p>
          The numbers stay in this page. You can copy the brief yourself. The calculator cannot check an
          account, launch ads or authorize spending.
        </p>
        <a id="dashboard" className="action" href={dashboardUrl}>
          Open Egbe Dashboard →
        </a>
      </section>
      <Script src="/tools/ads-budget.js" strategy="afterInteractive" />
    </>
  );
}
