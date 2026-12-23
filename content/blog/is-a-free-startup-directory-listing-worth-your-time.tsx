import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "is-a-free-startup-directory-listing-worth-your-time";

export const directoryChoice: Post = {
  slug,
  title: "Is a free startup directory listing worth your time?",
  description: "Have 30 minutes for one application? Check who can find your app, what the directory asks for and whether you can trace a signup to the listing.",
  category: "Customer acquisition",
  publishedAt: "2026-12-23",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "The ranking and product page share one destination, so the tag alone cannot distinguish the two.",
  },
  sections: [
    ["check-the-offer", "Check the offer"],
    ["trace-the-link", "Trace the link"],
    ["time-limit", "Time limit"],
    ["measure-one-week", "Measure one week"],
    ["check-two-listings", "Check two listings"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>You sell a study planner to US college students. A few have already paid. You have half an hour before your next call and two tabs open, Startup Stash and Fazier.</p>
        <p><strong>Close both tabs today.</strong> You can’t add a link to another site in exchange for a listing. That rules out Fazier’s free option. On Startup Stash, you still need to know whether a student browsing for a planner could find your free listing and follow a link you can identify.</p>
        <p>Here’s what would make one application worth those 30 minutes.</p>
      <section id="check-the-offer">
        <h2>Read the offer before filling out the form</h2>
        <p>A <a href="https://www.reddit.com/r/EntrepreneurRideAlong/comments/1sl4bjz/i_submitted_my_startup_to_60_directories_in_2/" target="_blank" rel="noopener">founder who submitted to 60 directories</a> kept a record of each submission. For a single afternoon, start that record one step earlier. What would you need to see before typing your product description?</p>
        <p>We checked these pages on December 17, 2026. The study planner and its constraints are fictional.</p>
        <table role="table" className={styles.comparison}>
          <caption>Two directory offers checked on December 17, 2026</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Directory</th><th role="columnheader" scope="col">What you can inspect today</th><th role="columnheader" scope="col">What the free route requires</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Startup Stash</th><td role="cell"><span aria-hidden="true">What you can inspect today</span><a href="https://startupstash.com/explore/productivity-collaboration/" target="_blank" rel="noopener">Productivity & teamwork</a> highlights work like meetings and projects. A <a href="https://startupstash.com/tools/mailchimp/" target="_blank" rel="noopener">Mailchimp profile</a> links to Mailchimp. Its listing plan is unclear.</td><td role="cell"><span aria-hidden="true">What the free route requires</span>The <a href="https://startupstash.com/get-listed/" target="_blank" rel="noopener">free application</a> can take a few weeks. Editors check facts, price and fit. The paid Growth offer explicitly includes category placement and a permanent link. We couldn’t verify those terms for a free application.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Fazier</th><td role="cell"><span aria-hidden="true">What you can inspect today</span>The <a href="https://fazier.com/topics/productivity" target="_blank" rel="noopener">Productivity section</a> includes a mix of tools. <a href="https://fazier.com/launches/focusstack" target="_blank" rel="noopener">FocusStack</a> has a Visit link and describes tracking work for teams.</td><td role="cell"><span aria-hidden="true">What the free route requires</span><a href="https://fazier.com/submit" target="_blank" rel="noopener">Basic</a> costs $0 and requires a link back from your homepage or footer. Fazier lists a window of up to 30 days. Homepage selection is separate.</td></tr>
          </tbody>
        </table>
        <p>Startup Stash also describes a <a href="https://startupstash.com/submit-your-startup/" target="_blank" rel="noopener">nonrefundable $19 review</a>. If the form asks for payment, stop. A free application can still end in rejection.</p>
        <p>Try to find a product a student would use to plan finals. Could you get there from the category without knowing its name? Finding a team time tracker tells you little about that trip. Even a traffic estimate for the entire directory can’t tell you how many US students browse that section.</p>
      </section>
      <section id="trace-the-link">
        <h2>A working link can still leave you guessing</h2>
        <p>Take a consumer example. On December 17, the party game untatu appeared in <a href="https://microlaunch.net/" target="_blank" rel="noopener">Microlaunch’s December lineup</a>. Both the lineup and the <a href="https://microlaunch.net/p/untatu" target="_blank" rel="noopener">game’s own page</a> linked to <code>untatu.com/?ref=microlaunch</code>.</p>
        <p>Imagine seeing that address in your visit records. You could recognize the directory tag. Which of the two pages sent the visitor? The tag alone can’t tell you. The game’s price also tells you nothing about what the maker paid for placement.</p>
        <p><a href="https://scienceofapps.com/blog/track-directory-referral-traffic/" target="_blank" rel="noopener">Science of Apps describes tagging individual listings</a>. Before applying, check whether you can supply a destination used only on the product page. For the planner, that might be an existing link ending in <code>/study?ref=stash_profile</code>. Check that it survives redirects and that your existing records keep the tag when someone creates an account. If the directory reuses it across pages, you’ve lost that distinction.</p>
      </section>
      <section id="time-limit">
        <h2>Give the application 15 minutes or skip it</h2>
        <p>Here’s one way to spend the half hour. Allow five minutes per directory to check the category and terms. Reserve five more to verify how your link would show up in your records. That leaves 30 − 10 − 5 = <strong>15 minutes</strong> to complete one form using material you already have.</p>
        <p>Suppose you find a comparable student planner through the category. You also have written terms confirming that an accepted free Startup Stash listing can appear there with your own separate link, with no fee or return link. Your records preserve the tag. In that case, use the last 15 minutes for Startup Stash alone.</p>
        <p>If the answers are still missing, skip both. With only 20 minutes in total, the same checks leave five minutes. Save your findings and leave the 15-minute form for another day. If you need visitors this week, <a href="/blog/next-acquisition-channel/#compare-channels">compare options that can meet your deadline</a>.</p>
      </section>
      <section id="measure-one-week">
        <h2>Start the clock when the listing appears</h2>
        <p>If the page goes live Monday at noon, check the actual link and review the first seven days the following Monday at noon in the same time zone. Leave the weeks spent waiting for approval out of the count. If the link is missing or stripped of its tag, record that gap and pause further submissions.</p>
        <p>Suppose you excluded your own test and found two visits that week.</p>
        <table role="table" className={styles.comparison}>
          <caption>Two visits in the first seven days after publication</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Visit</th><th role="columnheader" scope="col">What you can count</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">One visit through the distinct listing link, with one confirmed account created in that session</th><td role="cell"><span aria-hidden="true">What you can count</span>One signup associated with the link. Someone could still have shared that URL elsewhere.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">One visit with no saved source</th><td role="cell"><span aria-hidden="true">What you can count</span>One unknown visit. Give the listing no credit for it.</td></tr>
          </tbody>
        </table>
        <p>Keep the listing and the record of that one signup. It doesn’t establish a sale or justify another round of applications. If someone later buys, <a href="/blog/marketing-stack-for-ai-agents/#check-one-order">check the order against the original source</a>. A quiet week with a working link means you saw no activity through it in that window. A broken measurement leaves the result unknown. <strong>Don’t repeat an unmeasurable submission.</strong></p>
      </section>
      <section id="check-two-listings">
        <h2>Check two listings before you apply</h2>
        <PlanPrompt>{"Draft a private decision for my US study planner. Use only these notes.\nI have paying customers, 30 minutes, $0 and no permission to link back.\nAllow 10 minutes for both directory checks, 5 for the link check and\n15 per application.\n\nA offers free review. I found team tools. Student discovery, placement\nand a distinct link on a free profile are unverified.\nB requires a homepage or footer link. I cannot add one.\n\nChoose one application or neither. Name the missing evidence.\nReconsider if A confirms a suitable category and a separate link\nthat survives through signup, with no fee or return link, and I find\na comparable student app there. What if I have only 20 minutes?\nGive me a seven-day check starting at publication. Keep one signup\nvia the listing link separate from one visit with no saved source.\nExplain when to stop if the link changes.\n\nDo not access accounts, edit a site, contact anyone, submit a form,\nspend, publish or launch. Return a draft only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_directory_check">Open Egbe Dashboard to check two listings before applying</a>
      </aside>
    </>
  );
}
