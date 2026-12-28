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
      <h1>
        Did first payments <span>cover your ads?</span>
      </h1>
      <p className="lead">
        One verified ad group, one fixed USD payout. For other plans or currencies, use details.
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
              <label htmlFor="spend">
                <span>
                  Ad spend <small>Invoice after ad credits</small>
                </span>
                <input
                  id="spend"
                  type="text"
                  inputMode="decimal"
                  placeholder="$"
                  autoComplete="off"
                  spellCheck="false"
                  aria-describedby="spendError"
                />
              </label>
              <p id="spendError" className="error"></p>
              <label htmlFor="paid">
                <span>
                  First payments <small>Confirmed trial payers only</small>
                </span>
                <input
                  id="paid"
                  type="text"
                  inputMode="numeric"
                  placeholder="Count"
                  autoComplete="off"
                  spellCheck="false"
                  aria-describedby="paidError"
                />
              </label>
              <p id="paidError" className="error"></p>
              <label htmlFor="net">
                <span>
                  Kept per payment <small>After refunds, fees and costs</small>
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
              <div className="foot">
                <small>Skip pending charges and renewals.</small>
                <button id="reset">Reset</button>
              </div>
            </div>
            <section
              id="result"
              aria-live="polite"
              aria-atomic="true"
              aria-label="Cash coverage"
              tabIndex={-1}
            >
              <p id="stage"></p>
              <h2 id="answer"></h2>
              <div id="meter">
                <div className="numbers">
                  <strong id="percent"></strong>
                  <span id="amounts"></span>
                </div>
                <progress
                  aria-label="Share of cash cost covered"
                  id="progress"
                  max={1000}
                  value={0}
                ></progress>
              </div>
              <p id="next"></p>
              <p id="limit"></p>
            </section>
          </div>
          <div id="handoff" hidden>
            <div>
              <h2>Review this group with Egbe</h2>
              <p>Copy the task and paste it into your workspace. Opening Egbe sends no figures.</p>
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
        <details id="advanced">
          <summary>
            <span>Detailed check · plans, refunds &amp; dates</span>
            <span>Back to the three numbers</span>
          </summary>
          <p>
            Use a separate report for one group in USD, EUR or GBP. Your quick figures stay separate.
            Never mix currencies.
          </p>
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
                <option value="blank">Your figures</option>
              </select>
            </label>
            <button id="clear" type="button">
              Clear details
            </button>{" "}
            <a className="jump" href="#fullResult">
              See result ↓
            </a>
          </div>
          <div className="columns">
            <div id="fullEntry">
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
                      Optional check for a mixed report. Enter both counts to separate confirmed ad links
                      from other first payments. Leave both blank if unknown.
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
                    <input id="fullSpend" type="text" inputMode="decimal" autoComplete="off" />
                  </label>
                  <label>
                    Credit applied
                    <input id="credit" type="text" inputMode="decimal" autoComplete="off" />
                  </label>
                </div>
                <p>
                  Enter the cost before promo credit. Use 0 for no credit. Use a dot or comma for
                  decimals, with no thousands separators.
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
                  Use 0 for none. Keep unresolved charges out of receipts. Count an ended trial as unpaid
                  only when no charge is outstanding.
                </p>
              </section>
              <section>
                <h2>
                  <span>04</span> First payments
                </h2>
                <p>
                  Enter totals per plan. Include refunded first charges, exclude renewals. For no charges
                  enter zeros.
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
                <div id="fullResult" tabIndex={-1} aria-live="polite" aria-atomic="true"></div>
                <p className="caution">
                  This check cannot establish what ads caused or justify more spending. Later refunds can
                  change the balance.
                </p>
              </div>
              <details id="agent">
                <summary>Brief your agent</summary>
                <p>Review the aggregate figures before copying. Nothing is sent automatically.</p>
                <textarea
                  readOnly
                  rows={6}
                  aria-label="Agent request"
                  id="brief"
                  autoComplete="off"
                ></textarea>
                <button type="button" id="copy">
                  Copy brief
                </button>{" "}
                <small id="feedback" role="status"></small>
                <p>Paste the task into Egbe yourself. No figures transfer with the link.</p>
                <a id="dashboardDetail" href={dashboardUrl} target="_blank" rel="noopener noreferrer">
                  Open Egbe ↗
                </a>
              </details>
              <a className="jump" href="#fullEntry">
                Back to entries ↑
              </a>
            </aside>
          </div>
        </details>
      </div>
      <details className="method">
        <summary>How to check by hand</summary>
        <p>
          Match the ad bill and confirmed first payments to one group at the same cutoff. Use cash spend after
          credits. Count each first charge once, even after a refund. Keep renewals and pending payments out.
          Leave unknown amounts blank. Keep currencies separate.
        </p>
        <p>
          For one fixed payout, multiply first payers by the amount kept per payment. Subtract cash spend from
          that total. Divide the total by positive spend for coverage. Percentages round down to a tenth.
          A shortfall of one cent still counts. For a shortfall, divide by the same positive net payout and
          round up to a whole payment. Check that enough trials can still pay.
        </p>
        <p>
          <strong>Example.</strong> Four first payments at $40 net leave $160 against $200 in ads. That covers
          80% with $40 still to go. One more at $40 would cover it. This tells you nothing about whether it
          will arrive.
        </p>
        <p>
          Enter a negative net amount for a loss. For different plans, add first receipts less refunds and
          variable costs for each plan. Subtract fees only once. If a cost is missing, the remaining
          amount is at most an upper bound. Compare cash and full ad costs separately. For example, $60 of net
          proceeds covers $60 of cash spend even if the full invoice was higher.
        </p>
        <p>
          Revisit when the last trial ends and charges settle. Later refunds can change the result. Coverage
          alone cannot show what ads caused or justify spending more.
        </p>

        <p>
          <a href="https://github.com/egbe-ai/egbe-labs/tree/8c5274194ecf59f5a0b8610d4a20a8ac9cad7160/tools/free-trial-payback-calculator">
            Detailed calculation code and eight examples on GitHub (v2)
          </a>
          . This earlier version covers the detailed model only.
        </p>
      </details>
      <Script src="/tools/trial-payback.js?v=3" strategy="afterInteractive" />
    </div>
  );
}
