import styles from "./pricing-example.module.css";

export function PricingExample() {
  return (
    <section className={styles.example} aria-labelledby="audit-bills">
      <div>
        <h3 id="audit-bills">What if a buyer only needs audits at launch?</h3>
        <p>Imagine a founder checking a website before launch. On December 29, 2026,{" "}
          <a href="https://siteory.co/pricing">Siteory</a> listed Single at $9 per full audit and Pro at $49 per month for up to ten.</p>
        <p>Compare one verified account after its <a href="https://siteory.co/faq">free full audit</a>.
          Count only paid audits. Assume no discounts or extra charges.</p>
        <p>At six audits, Pro saves $5. If the founder <a href="https://siteory.co/terms">lets Pro renew</a> and runs no audits the next month,
          Single saves $44 over two months. Cancel before renewal and Pro still costs $49.</p>
      </div>
      <div>
        <table>
          <caption>Example bills in USD before tax</caption>
          <thead><tr><th scope="col">Paid audits</th><th scope="col">Single</th><th scope="col">Pro</th></tr></thead>
          <tbody>
            <tr><th scope="row">5 in one month</th><td><strong>$45</strong></td><td>$49</td></tr>
            <tr><th scope="row">6 in one month</th><td>$54</td><td><strong>$49</strong></td></tr>
            <tr><th scope="row">6, then 0 over two months</th><td><strong>$54</strong></td><td>$98</td></tr>
          </tbody>
        </table>
        <p>These bills show what a buyer could save. To learn whether they bought again, ask about their last launch.</p>
        <blockquote>“After your last launch, when did you next pay for an audit, if at all?”</blockquote>
      </div>
    </section>
  );
}
