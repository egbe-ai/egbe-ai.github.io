import Script from "next/script";
import { budgetTool, catalogPath } from "../../../lib/tools";
import { dashboardUrl, getMetadata } from "../../../lib/site";
import "./calculator.css";

export const metadata = getMetadata({
  path: budgetTool.href,
  title: "Google Ads budget calculator | Egbe",
  description: budgetTool.description,
});

export default function Calculator() {
  return (
    <div className="ad-test">
      <a className="backlink" href={catalogPath}>
        ← All tools
      </a>

      <p className="tag">Google Ads budget calculator</p>
      <h1>
        What’s your <span>test limit?</span>
      </h1>
      <p className="lead">
        Compare what you can lose with what your first sales could cover. One plan, in USD.
      </p>
      <noscript>
        <p>JavaScript is off. Open the method below for a worked example.</p>
      </noscript>
      <div id="tool" hidden>
        <div id="quick" data-mode="own">
          <div className="sheet">
            <div id="entry">
              <div className="topline">
                <h2 id="mode">Your numbers</h2>
                <button id="demo" aria-pressed="false">
                  Try example
                </button>
              </div>
              <label htmlFor="risk">
                <span>
                  Loss limit <small>Cash at risk if nobody buys</small>
                </span>
                <input
                  id="risk"
                  type="text"
                  inputMode="decimal"
                  placeholder="$"
                  autoComplete="off"
                  spellCheck="false"
                  aria-describedby="riskError"
                />
              </label>
              <p id="riskError" className="error"></p>
              <label htmlFor="net">
                <span>
                  Kept per sale <small>After costs and reserve</small>
                </span>
                <input
                  id="net"
                  type="text"
                  inputMode="decimal"
                  placeholder="$"
                  autoComplete="off"
                  spellCheck="false"
                  aria-describedby="netError"
                />
              </label>
              <p id="netError" className="error"></p>
              <label htmlFor="target">
                <span>
                  Target sales <small>First purchases only</small>
                </span>
                <input
                  id="target"
                  type="text"
                  inputMode="numeric"
                  placeholder="Count"
                  autoComplete="off"
                  spellCheck="false"
                  aria-describedby="targetError"
                />
              </label>
              <p id="targetError" className="error"></p>
              <div className="foot">
                <small>Target sales are hypothetical.</small>
                <button id="reset">Reset</button>
              </div>
            </div>
            <section
              id="result"
              aria-live="polite"
              aria-atomic="true"
              aria-label="Estimated total test ceiling"
              tabIndex={-1}
            >
              <p id="stage"></p>
              <h2 id="answer"></h2>
              <div id="meter" hidden>
                <div className="numbers">
                  <span>Loss limit</span>
                  <strong id="loss"></strong>
                </div>
                <progress id="lossBar" max={10000} value={0} aria-hidden="true"></progress>
                <div className="numbers">
                  <span id="salesLabel">Sales coverage</span>
                  <strong id="coverage"></strong>
                </div>
                <progress id="salesBar" max={10000} value={0} aria-hidden="true"></progress>
              </div>
              <p id="next"></p>
              <p id="limit"></p>
            </section>
          </div>
          <div id="handoff" hidden>
            <div>
              <h2>Review test costs with Egbe</h2>
              <p>
                Copy the task to check fees and assumptions before drafting. Opening Egbe sends no figures.
              </p>
            </div>
            <div className="actions">
              <button id="quickCopy">Copy task</button>
              <a id="dashboard" href={dashboardUrl} target="_blank" rel="noopener noreferrer">
                Open Egbe ↗
              </a>
            </div>
            <details id="preview">
              <summary>Preview task</summary>
              <textarea
                id="task"
                rows={5}
                aria-label="Task for your agent"
                readOnly
                autoComplete="off"
              ></textarea>
            </details>
            <small id="notice" role="status"></small>
          </div>
        </div>
        <details id="advanced" data-mode="own">
          <summary>
            <span>Calculate ad spend after setup &amp; fees</span>
            <span>Back to the three numbers</span>
          </summary>
          <p>
            Work from actual first orders in USD. Use decimals with a point, one plan and a single fee. This
            separate check leaves your quick estimate alone.
          </p>
          <div className="bar">
            <strong id="detailMode">Your details</strong>
            <button id="sample" aria-pressed="false">
              Try example
            </button>
            <button id="clear">Clear details</button>
          </div>
          <div className="columns">
            <section id="fullEntry" aria-label="Detailed inputs">
              <fieldset>
                <legend>
                  <b>01</b>First sales
                </legend>
                <div className="fields">
                  <label>
                    Net payments
                    <span className="box">
                      <input id="sales" inputMode="decimal" autoComplete="off" />
                    </span>
                  </label>
                  <label>
                    Delivery costs
                    <span className="box">
                      <input id="costs" inputMode="decimal" autoComplete="off" />
                    </span>
                  </label>
                  <label>
                    First buyers
                    <span className="box">
                      <input id="buyers" inputMode="numeric" autoComplete="off" />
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
                      <input id="fullRisk" inputMode="decimal" autoComplete="off" />
                    </span>
                  </label>
                  <label>
                    Reserve per sale
                    <span className="box">
                      <input id="reserve" inputMode="decimal" autoComplete="off" />
                    </span>
                  </label>
                  <label>
                    Sales to cover test
                    <span className="box">
                      <input id="fullTarget" inputMode="numeric" autoComplete="off" />
                    </span>
                  </label>
                </div>
                <p className="tip">
                  How much can you lose if nobody buys? Choose how many sales should cover the test. Treat the
                  target as hypothetical.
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
                      <input id="setup" inputMode="decimal" autoComplete="off" />
                    </span>
                  </label>
                  <label>
                    One-time fee (%)
                    <span className="box">
                      <input id="rate" inputMode="decimal" autoComplete="off" />
                    </span>
                  </label>
                  <label>
                    Fee applies to
                    <select id="base" defaultValue="unknown" autoComplete="off">
                      <option value="media">Ads only</option>
                      <option value="both">Ads + setup</option>
                      <option value="unknown">Unknown</option>
                    </select>
                  </label>
                  <label className="full">
                    Can you enforce a total campaign budget for the test dates?
                    <select id="control" autoComplete="off">
                      <option value="unknown">Not confirmed</option>
                      <option value="daily">Average daily budget only</option>
                      <option value="total">Total limit and dates confirmed</option>
                    </select>
                  </label>
                </div>
                <p className="tip">
                  One fee rounded up to cents. Include all extra fixed costs once. For no fee, enter 0 and
                  select Ads only. Leave unknown costs blank. Multiple fees require a manual check.
                </p>
              </fieldset>

              <a className="jump" href="#fullResult">
                Review allocation ↓
              </a>
            </section>
            <aside>
              <section
                className="panel"
                id="fullResult"
                tabIndex={-1}
                aria-live="polite"
                aria-atomic="true"
                aria-label="Detailed allocation"
              >
                <small id="badge" className="badge"></small>
                <p id="caption"></p>
                <h2 id="amount"></h2>
                <p id="reason"></p>
                <p id="assumptions"></p>
                <div className="line">
                  <span>Ad spend</span>
                  <strong id="media"></strong>
                </div>
                <div className="line">
                  <span>Setup</span>
                  <strong id="fixed"></strong>
                </div>
                <div className="line">
                  <span>One-time fee</span>
                  <strong id="charge"></strong>
                </div>
                <div className="line" id="unused" hidden>
                  <span>Unused</span>
                  <strong id="slack"></strong>
                </div>
                <div className="line">
                  <span>All-in limit</span>
                  <strong id="cap"></strong>
                </div>
                <p id="check"></p>
                <p id="errors" hidden></p>
              </section>
              <details id="agent" hidden>
                <summary>Review the task for Egbe</summary>
                <textarea id="brief" rows={7} readOnly autoComplete="off" aria-label="Review task"></textarea>
                <div className="actions">
                  <button id="copy">Copy task</button>
                  <a id="dashboardDetail" href={dashboardUrl} target="_blank" rel="noopener noreferrer">
                    Open Egbe ↗
                  </a>
                </div>
                <small id="feedback" role="status"></small>
              </details>
              <details>
                <summary>How the allocation works</summary>
                <p id="formula"></p>
                <p>
                  Subtract costs and all reserves from net payments. Multiply by target sales and divide by
                  first buyers. Round down to cents once. Cap this at your loss limit.
                </p>
                <p>
                  Deduct setup. Find the largest ad amount that still fits after adding the fee rounded up to
                  cents on the selected base. Test the next cent too. Hold if you only have a daily average or
                  cannot enforce the full test limit.
                </p>
              </details>
            </aside>
          </div>
        </details>
      </div>
      <details className="method">
        <summary>How to check by hand</summary>
        <p>
          Choose one plan. From one representative first payment, subtract refunds, sales tax, delivery costs
          and any reserve once. Exclude renewals. Leave unknowns blank. For varying amounts, subtract costs
          and all reserves from total net payments for one plan. Multiply by target sales, divide by first
          buyers and round down to cents just once.
        </p>
        <p>
          For a fixed amount per sale, multiply it by your target number of first sales. Take the smaller of
          this amount and the cash you could lose with no sales. If either is zero or negative, stop. For a
          $150 loss limit, $30 kept each and three sales, the entire test could cost at most $90. At five
          sales both limits reach $150.
        </p>
        <p>
          This is a ceiling for the full test, including fees and setup. Never use it as a daily budget.
          Verify costs, dates and an enforceable total cap yourself before drafting. No spending is
          authorized.
        </p>
        <p>
          For a single flat fee, add setup to ad spend and the fee. Round the fee up to cents on the agreed
          base. Reduce the ad amount until the total fits and one more cent would exceed the ceiling. Hold if
          charges or limits are uncertain.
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
            View the detailed method, code and tests in Egbe Labs (v1.1)
          </a>
        </p>
      </details>
      <section className="faq">
        <h2>Check your budget assumptions</h2>
        <details className="method">
          <summary id="loss-limit-and-sales">Why does a $100 loss limit give a $30 ceiling?</summary>
          <p>
            In the detailed example, five first buyers paid $120 net. Delivery cost $50 and you set aside $4
            per buyer. That leaves $10 per sale. Three sales cover $30 whether you can risk $45 or $100. With
            $5 setup and one 10% fee on ads, $22.72 fits. Reduce the loss limit to $20 and only $13.63 fits.
          </p>
        </details>
        <details className="method">
          <summary id="buyers-on-different-plans">What if buyers chose different plans?</summary>
          <p>
            Separate the advertised plan first. Suppose two annual buyers paid $90 and cost $36 to serve,
            while three monthly buyers paid $30 and cost $14. For a monthly test, use just $30, $14 and three
            buyers in the detailed check. A $4 reserve each leaves $4 across three sales. Even $5 of setup
            would exceed this. If you cannot separate costs, leave them blank.
          </p>
        </details>
        <details className="method">
          <summary id="two-separate-fees">What if I pay two separate 5% fees?</summary>
          <p>
            Leave the fee blank and check both charges manually. At $22.61 for ads, rounding each fee up gives
            $1.14 twice. A single 10% fee rounds up to $2.27. With $5 setup the totals differ by one cent,
            $29.89 versus $29.88. Verify the base and rounding for each charge.
          </p>
        </details>
      </section>

      <Script src="/tools/ads-budget.js?v=2" strategy="afterInteractive" />
    </div>
  );
}
