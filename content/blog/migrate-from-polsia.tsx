import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "migrate-from-polsia";

export const polsiaMigration: Post = {
  slug,
  title: "Moving from Polsia? Test paid access before you switch",
  description: "Test a returning subscriber on a separate copy of your app. Check code, data, domains and billing, then decide whether to switch or keep the current version live.",
  category: "Product operations",
  publishedAt: "2026-12-16",
  minutes: 8,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Three access records on each side, but the subscriber paid through December 31 sees checkout.",
  },
  sections: [
    ["export-options", "Export options"],
    ["who-has-control", "Who has control?"],
    ["test-a-copy", "Test a copy"],
    ["check-paid-access", "Check paid access"],
    ["how-egbe-helps", "How Egbe helps"],
    ["recovery-plan", "Recovery plan"],
    ["audit-request", "Audit request"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Imagine a subscriber paid for a year of guitar lessons. On your new copy of the app, they sign in, see their practice history and get asked to buy the course again. Every table has the expected number of rows.</p>
        <p><strong>Stop the switch.</strong> The app found the right person and still gave them the wrong access. Before you migrate from Polsia, check what a returning customer can actually open, who can restore the old version and which system will handle the next renewal.</p>
        <p>The exercise below uses fictional accounts. You can work through it without a Polsia export, a new hosting account or a live payment.</p>
      <section id="export-options">
        <h2>Can you export your Polsia code?</h2>
        <p>Start by finding the account that controls the repository. In its <a href="https://polsia.com/terms" target="_blank" rel="noopener">September 17, 2026 terms</a>, Polsia says you retain ownership of source code and data in the cloud resources it provisions. It also describes using Polsia-managed provider accounts unless you connected your own. You can own the code and still need help obtaining a copy.</p>
        <p>Here’s where Polsia’s public guides point as of December 16, 2026. We checked the instructions without signing into a company or requesting an export.</p>
        <ul>
          <li><strong>Code.</strong> After setup, <a href="https://polsia.com/login" target="_blank" rel="noopener">sign in</a>, select the company and look under <strong>Menu → Help & More → Download Code</strong>. <a href="https://help.polsia.com/download-or-export-your-code" target="_blank" rel="noopener">Polsia’s code guide</a> directs oversized or timed-out exports to support. It says direct collaborator access to its managed GitHub repository is unavailable. Check what history you actually have.</li>
          <li><strong>Database.</strong> Owners can use <strong>Website → … → Database download</strong> when available. <a href="https://help.polsia.com/download-your-database" target="_blank" rel="noopener">Polsia’s database guide</a> describes a PostgreSQL snapshot. The archive initially lasts <strong>24 hours</strong>. A new ready export replaces the previous one. Record when the snapshot began and account for later writes separately.</li>
          <li><strong>What’s missing.</strong> Check the database archive’s README for omitted features. Database roles and permissions are excluded. Your app’s subscription rules need their own test. Polsia also says the dashboard has no separate export for reports, tasks and chat history. Preserve the decisions you need in your own notes.</li>
        </ul>
        <p>Keep any permitted exports in private storage you control. Never paste archives into an agent chat. If you have only the database, you still need an independent copy of the app.</p>
        <p><strong>Keep the original service available while you check.</strong> Section 12 of those terms describes 30 days for data export after termination and 30 days of access to provisioned infrastructure unless you request earlier removal. It also says public dashboards and subdomains are disabled on termination and scheduled work stops. The 30-day period doesn’t extend a particular archive’s expiry or keep your app’s address working.</p>
      </section>
      <section id="who-has-control">
        <h2>Who controls each part of the app?</h2>
        <p>For each row, record the owner, what you could recover, what passed on the copy and who can restore the original. Use role names and status labels. Keep credentials and customer records private.</p>
        <table role="table" className={styles.comparison}>
          <caption>Inventory before a move</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Item</th><th role="columnheader" scope="col">Evidence to look for</th><th role="columnheader" scope="col">Stop if…</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Source and build</th><td role="cell"><span aria-hidden="true">Evidence to look for</span>A retrievable copy of the live revision, its dependencies and a list of required settings by name only</td><td role="cell"><span aria-hidden="true">Stop if…</span>You can view the site but can’t rebuild it independently.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Database and uploads</th><td role="cell"><span aria-hidden="true">Evidence to look for</span>A documented export route for records and files, plus a way to verify who owns each item</td><td role="cell"><span aria-hidden="true">Stop if…</span>You have code but no way to recover saved work.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Address and sign-in</th><td role="cell"><span aria-hidden="true">Evidence to look for</span>Control of the domain registrar, DNS records and sign-in return addresses, plus a separate test address</td><td role="cell"><span aria-hidden="true">Stop if…</span>The only route back depends on a subdomain you could lose.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Customers and paid rights</th><td role="cell"><span aria-hidden="true">Evidence to look for</span>A way to link each returning account to its plan, paid-through date and purchase history</td><td role="cell"><span aria-hidden="true">Stop if…</span>A return visit could create a second account or ask an existing subscriber to pay again.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Billing</th><td role="cell"><span aria-hidden="true">Evidence to look for</span>A named owner for renewals, cancellations, refunds and payment notifications</td><td role="cell"><span aria-hidden="true">Stop if…</span>You can’t establish which system will charge next or whether existing agreements can continue.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Email</th><td role="cell"><span aria-hidden="true">Evidence to look for</span>The sender setup and a private preview of sign-in and receipt emails</td><td role="cell"><span aria-hidden="true">Stop if…</span>A test could deliver real messages or a returning buyer could lose their sign-in link.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Scheduled work</th><td role="cell"><span aria-hidden="true">Evidence to look for</span>A list of recurring jobs, where they run, who owns them and the last confirmed result</td><td role="cell"><span aria-hidden="true">Stop if…</span>Both copies could send the same reminder or act on the same payment.</td></tr>
          </tbody>
        </table>
        <p>If you bought the domain through Polsia, <a href="https://help.polsia.com/manage-dns-and-transfer-a-purchased-domain" target="_blank" rel="noopener">check which DNS records you can change</a>. Polsia manages the records for the main site, www and mail. Being able to add a test subdomain doesn’t establish control over the live address.</p>
        <p><strong>Keep company deletion out of the rehearsal.</strong> <a href="https://help.polsia.com/manage-customer-subscriptions" target="_blank" rel="noopener">Polsia’s subscription guide</a> distinguishes stopping future renewals from ending access today. <a href="https://help.polsia.com/buyer-subscriptions-after-company-deletion" target="_blank" rel="noopener">Deleting a company</a> has a different consequence. Polsia says recurring buyer subscriptions sold through Polsia Payments are canceled as deletion begins. Confirm who controls the billing agreement before changing anything.</p>
      </section>
      <section id="test-a-copy">
        <h2>Rehearse on an independent copy</h2>
        <p>Use a separate test address and storage with synthetic accounts, files and payment events. Keep live credentials, real payments, outgoing mail and production schedules out of the rehearsal. If you can’t isolate the copy, stop at the inventory.</p>
        <ol>
          <li><strong>Rebuild the known version.</strong> Record which revision the copy runs. Give it a new sample lesson and verify the lesson survives a restart.</li>
          <li><strong>Check ownership.</strong> Compare counts and then open each saved item as its expected owner. Verify that a different test account can’t see it.</li>
          <li><strong>Return as a subscriber.</strong> Sign out and come back through the usual sign-in method in the test environment. Confirm the same account, saved progress, plan and paid-through date. Open a paid lesson without starting checkout.</li>
          <li><strong>Try the exceptions.</strong> Check a free account and a canceled subscription with time left. Replay one simulated payment notification. Confirm it doesn’t add a second purchase, extend the term twice or initiate a charge.</li>
          <li><strong>Repeat one routine job privately.</strong> For example, preview tomorrow’s practice reminder for the sample accounts. Check the recipient count and keep delivery off.</li>
        </ol>
      </section>
      <section id="check-paid-access">
        <h2>Three rows on both sides, one reason to stop</h2>
        <p>Suppose your app lets a subscriber who turns off renewal keep lessons through the end of the paid term. On December 16, you compare two copies of the same three synthetic accounts. Each has one saved practice plan and one access record.</p>
        <table role="table" className={styles.comparison}>
          <caption>Lesson access on December 16</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Test account</th><th role="columnheader" scope="col">Expected after signing back in</th><th role="columnheader" scope="col">Observed on the copy</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Annual, renews next year</th><td role="cell"><span aria-hidden="true">Expected after signing back in</span>Open the paid lesson and own practice plan</td><td role="cell"><span aria-hidden="true">Observed on the copy</span>Both open</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Annual, renewal off, paid through December 31</th><td role="cell"><span aria-hidden="true">Expected after signing back in</span>Open the paid lesson and own practice plan</td><td role="cell"><span aria-hidden="true">Observed on the copy</span>Plan opens, lesson asks for payment</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Free</th><td role="cell"><span aria-hidden="true">Expected after signing back in</span>Open own practice plan, paid lesson stays locked</td><td role="cell"><span aria-hidden="true">Observed on the copy</span>Plan opens, lesson stays locked</td></tr>
          </tbody>
        </table>
        <p>The totals match. Each side has three accounts, three practice plans and three access records. But only <strong>2 of 3</strong> accounts have the right permissions. Two people should have access to the lesson and only one does.</p>
        <p>Cancel the proposed switch. Keep serving the original app. Check whether the copy treats “renewal off” as “access ended.” That’s a hypothesis until you inspect the rule. Repeat all three checks after a correction, including a simulated visit after December 31 when the second account should lose access under this example’s policy. A passing sample still leaves the real billing arrangements to verify.</p>
      </section>
      <section id="how-egbe-helps">
        <h2>What Egbe can help you check</h2>
        <p><a href="https://docs.egbe.ai/start/quickstart/" target="_blank" rel="noopener">Egbe’s Quickstart</a> starts with a project folder. <a href="https://docs.egbe.ai/infrastructure/hosting-and-data/" target="_blank" rel="noopener">Hosting and data</a> explains how to preserve Git history and where persistent data lives. Git history won’t bring over the running database. A custom domain on Egbe requires admin setup and an enabled allowance.</p>
        <p><a href="https://docs.egbe.ai/infrastructure/accounts-and-payments/" target="_blank" rel="noopener">Accounts and payments</a> covers repeat sign-in, Stripe payment events and the rights your app grants after a purchase. <a href="https://docs.egbe.ai/concepts/project-artifacts/" target="_blank" rel="noopener">Project artifacts</a> describes how to keep the rehearsal notes and the next check in your project. We haven’t verified automatic transfer of Polsia logins, subscription agreements, provider accounts or schedules into Egbe. Check <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">access and costs</a> before approving any new resources.</p>
      </section>
      <section id="recovery-plan">
        <h2>Write the way back before changing the address</h2>
        <p>Check whether the old version can actually run. <a href="https://help.polsia.com/roll-back-your-app" target="_blank" rel="noopener">Polsia’s rollback guide</a> explains that some older versions are unavailable when the data structure has changed. On the isolated copy, rehearse a return to the known version after a sample customer saves a new practice plan. Confirm the plan survives, the right subscriber can still open the lesson and exactly one system is responsible for renewals.</p>
        <p>If a check fails before the move, leave customers on the original. If it fails after traffic has started moving, pause the rollout and follow the rehearsed recovery plan. Account for new orders and edits before directing customers back. Restoring yesterday’s database without reconciling today’s activity could erase work or misstate a payment. If nobody can reconcile those changes, the move isn’t ready.</p>
      </section>
      <section id="audit-request">
        <h2>Copy this private audit request</h2>
        <PlanPrompt>{"Draft a readiness review for a possible move from Polsia. Work only from\nthis anonymous inventory. Mark missing evidence unknown.\nSource copy and build [status]. Database and uploads [status].\nDomain, test address, email and sign-in return paths [status].\nBilling owner and renewal agreements [status]. Recurring jobs [status].\nPrevious version and recovery rehearsal [status].\n\nSynthetic rehearsal on December 16. Both sides have three accounts,\nthree practice plans and three access records. All open their own plans.\nAnnual customer passes. Free customer stays locked out of paid lessons.\nA subscriber with renewal off is paid through December 31 and should\nretain access but sees checkout. No real payment was attempted.\n\nCompare expected and observed rights account by account. Give a go or\nhold decision, the first blocking mismatch, a question for the owner,\nand a private retest and recovery checklist. Distinguish what failed\nfrom possible causes. Never ask for credentials or personal data.\nNo external calls, live access, transfer commands, copying, account or\nDNS changes, shutdowns, messages, spending, publication or launch.\nReturn the draft in this chat only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_polsia_copy_check">Open Egbe Dashboard to plan a check on a copy</a>
      </aside>
    </>
  );
}
