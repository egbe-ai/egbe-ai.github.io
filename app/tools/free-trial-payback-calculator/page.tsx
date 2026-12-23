import Script from "next/script";
import { catalogPath, trialTool } from "../../../lib/tools";
import { dashboardUrl, getMetadata } from "../../../lib/site";
import "./trial.css";

export const metadata = getMetadata({
  path: trialTool.href,
  title: trialTool.title + " | Egbe",
  description: trialTool.description,
});

export default function TrialPayback() {
  return (
    <div className="payback">
      <a className="backlink" href={catalogPath}>
        ← All tools
      </a>

      <p className="tag">Free trial payback calculator</p>
      <h1>Did first payments cover your ads?</h1>
      <p className="lead">
        Compare what you kept after free trials with what you spent. Use one ad group and one currency. No
        account needed. Choose <strong>Clear all</strong> to enter your own figures. Entries stay on this
        page.
      </p>
      <noscript>
        <p>JavaScript is off. Use the worked example below to calculate by hand.</p>
      </noscript>
      <div id="tool" hidden>
        <div className="bar">
          <label>
            Replace all entries
            <select id="preset" autoComplete="off">
              <option value="base">Example · pending charge</option>
              <option value="plans">Example · two plans</option>
              <option value="partial">Example · missing fees</option>
              <option value="custom" disabled>
                Edited example
              </option>
              <option value="blank" disabled>
                Your figures
              </option>
            </select>
          </label>
          <button id="clear" type="button">
            Clear all
          </button>{" "}
          <a className="jump" href="#result">
            See result ↓
          </a>
        </div>
        <div className="columns">
          <div id="entry" tabIndex={-1}>
            <section>
              <h2>
                <span>01</span> Advertising
              </h2>
              <div className="grid">
                <label>
                  Trial attribution
                  <select id="source" autoComplete="off">
                    <option value="">Unknown or mixed</option>
                    <option value="one">One verified ad group</option>
                  </select>
                </label>
                <label>
                  All amounts in
                  <select id="unit" autoComplete="off">
                    <option value="">Unknown or mixed</option>
                    <option>USD</option>
                    <option>EUR</option>
                    <option>GBP</option>
                  </select>
                </label>
                <div id="mixed" hidden>
                  <p>
                    Optional check for a mixed report. Enter both counts to separate confirmed ad links from
                    other first payments. Leave both blank if unknown.
                  </p>
                  <div className="grid">
                    <label>
                      All app first charges
                      <input id="appPaid" inputMode="numeric" autoComplete="off" />
                    </label>
                    <label>
                      Verified ad links
                      <input id="linked" inputMode="numeric" autoComplete="off" />
                    </label>
                  </div>
                </div>
                <label>
                  Full ad cost
                  <input id="spend" type="text" inputMode="decimal" autoComplete="off" />
                </label>
                <label>
                  Credit applied
                  <input id="credit" type="text" inputMode="decimal" autoComplete="off" />
                </label>
              </div>
              <p>
                Enter the cost before promo credit. Use 0 for no credit. Use a dot or comma for decimals, with
                no thousands separators.
              </p>
            </section>
            <section>
              <h2>
                <span>02</span> Trial window <small>UTC</small>
              </h2>
              <div className="grid">
                <label>
                  First trial start
                  <input type="datetime-local" id="first" autoComplete="off" />
                </label>
                <label>
                  Last trial start
                  <input type="datetime-local" id="last" autoComplete="off" />
                </label>
                <label>
                  Latest trial end
                  <input type="datetime-local" id="end" autoComplete="off" />
                </label>
                <label>
                  Snapshot taken at
                  <input type="datetime-local" id="asof" autoComplete="off" />
                </label>
              </div>
              <p>
                Use the latest end across all trials, including extensions and early endings. Leave any
                unknown time blank.
              </p>
            </section>
            <section>
              <h2>
                <span>03</span> Trial status
              </h2>
              <p>
                Count each participant once at the snapshot. Include first payers in total starts and enter
                their charges in step 4.
              </p>
              <div className="grid">
                <label>
                  Total starts
                  <input id="total" inputMode="numeric" autoComplete="off" />
                </label>
                <label>
                  Still in trial
                  <input id="open" inputMode="numeric" autoComplete="off" />
                </label>
                <label>
                  Pending first charge
                  <input id="pending" inputMode="numeric" autoComplete="off" />
                </label>
                <label>
                  Ended unpaid
                  <input id="unpaid" inputMode="numeric" autoComplete="off" />
                </label>
                <label>
                  Unverified status
                  <input id="unknown" inputMode="numeric" autoComplete="off" />
                </label>
              </div>
              <p>
                Use 0 for none. Keep unresolved charges out of receipts. Count an ended trial as unpaid only
                when no charge is outstanding.
              </p>
            </section>
            <section>
              <h2>
                <span>04</span> First payments
              </h2>
              <p>
                Enter totals per plan. Include refunded first charges, exclude renewals. For no charges enter
                zeros.
              </p>
              <div id="rows"></div>
              <button type="button" id="add">
                + Add plan
              </button>
              <p>
                Receipts are before refunds and deductions. Deduct fees and variable costs of the first paid
                term, including costs kept on refunds. Count each cost once. Leave unknown refunds or
                deductions blank.
              </p>
            </section>
            <section>
              <h2>
                <span>05</span> What if? <small>Optional</small>
              </h2>
              <label>
                Net amount per additional first payment
                <input
                  id="rate"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="Leave blank if plans vary"
                />
              </label>
              <p>
                Assume one fixed amount after all costs and refunds for each future payer. Only open and
                pending trials can still pay in this scenario.
              </p>
            </section>
          </div>
          <aside>
            <div className="panel">
              <div id="result" tabIndex={-1} aria-live="polite" aria-atomic="true"></div>
              <p className="caution">
                This check cannot establish what ads caused or justify more spending. Later refunds can change
                the balance.
              </p>
            </div>
            <details id="agent">
              <summary>Brief your agent</summary>
              <p>Review the aggregate figures before copying. Nothing is sent automatically.</p>
              <textarea readOnly rows={6} aria-label="Agent request" id="brief" autoComplete="off"></textarea>
              <button type="button" id="copy">
                Copy brief
              </button>{" "}
              <small id="feedback" role="status"></small>
            </details>
            <a className="jump" href="#entry">
              Back to entries ↑
            </a>
          </aside>
        </div>
      </div>
      <section className="method">
        <h2>How to check by hand</h2>
        <p>
          For each plan, subtract refunds and first-term deductions from first receipts. Add the results.
          Subtract your ad cost after credit for the cash balance. Subtract the full ad cost instead to check
          coverage without the credit.
        </p>
        <p>
          <strong>Example.</strong> Ads cost $60 with no credit. Of 20 free trials, 15 ended unpaid, one
          charge is pending and four succeeded. The four brought in $80 with $20 in costs and no refunds. The
          $60 left covers the bill exactly. If the pending charge later contributes $15, the balance rises to
          +$15. Until it resolves, the result is provisional.
        </p>
        <p>
          For a fixed positive future contribution, divide a shortfall by that contribution and round up for
          coverage. For a surplus, round down and add one. Check both counts against the remaining trials.
        </p>
        <p>
          <a href="https://github.com/egbe-ai/egbe-labs/tree/8c5274194ecf59f5a0b8610d4a20a8ac9cad7160/tools/free-trial-payback-calculator">
            View the calculation code and eight examples on GitHub
          </a>
        </p>
      </section>

      <section>
        <h2>Review the numbers with your agent</h2>
        <p>
          Copy the brief above and paste it into your workspace if you want a second check. Opening Dashboard
          won’t transfer your figures.
        </p>
        <a id="dashboard" className="action" href={dashboardUrl}>
          Open Egbe Dashboard →
        </a>
      </section>
      <Script src="/tools/trial-payback.js" strategy="afterInteractive" />
    </div>
  );
}
