import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "app-store-featuring-nomination-for-an-update";

export const featuringNomination: Post = {
  slug,
  title: "Is this update worth an App Store featuring nomination?",
  description: "Compare two Gaia GPS release notes, pick one change to demonstrate and work backward from launch day using Apple’s two timing recommendations.",
  category: "App stores",
  publishedAt: "2026-12-25",
  minutes: 6,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "The junction lies 0.4 miles away in a straight line and 0.7 miles away along the trail.",
  },
  sections: [
    ["two-updates", "Two updates"],
    ["test-the-demo", "Test the demo"],
    ["timing", "Timing"],
    ["evidence", "Evidence"],
    ["compare-notes", "Compare notes"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Your hiking app has its first paying customers. The next update fixes a map that sometimes ignores taps and adds a tool for checking distance. You have time to prepare one demo for an App Store featuring nomination. Which change gets it?</p>
        <p><strong>Start with the distance tool.</strong> A hiker wants to know whether to walk as far as the next trail junction. If your test build can show the distance along that stretch of trail, you have a useful decision to demonstrate. If you can’t tell what the number measures, hold off on both ideas.</p>
        <p>A <a href="https://www.reddit.com/r/iOSAppsMarketing/comments/1re2tka/any_tips_on_getting_featured_by_apple/" target="_blank" rel="noopener">developer asked how to get an app in front of Apple’s editors</a>. Before spending time on the nomination, try giving a teammate the two release notes. Can they tell you who would use the change, what that person would do and what they’d see that could change their mind?</p>
      <section id="two-updates">
        <h2>What two Gaia GPS updates give you to work with</h2>
        <p>We checked the <a href="https://apps.apple.com/us/app/gaia-gps-mobile-trail-maps/id1201979492" target="_blank" rel="noopener">US App Store version history for Gaia GPS</a> on December 17, 2026. Here’s one change from each of two past releases.</p>
        <table role="table" className={styles.comparison}>
          <caption>Two changes from the US version history of Gaia GPS</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Version and US release date</th><th role="columnheader" scope="col">What the developer described</th><th role="columnheader" scope="col">What we’d look for in a similar upcoming build</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">2025.10, October 7, 2025</th><td role="cell"><span aria-hidden="true">What the developer described</span>The map responds to taps again after someone opens the map layers menu.</td><td role="cell"><span aria-hidden="true">What we’d look for in a similar upcoming build</span>Open the menu, return to the map and tap a point. Does the expected response return?</td></tr>
            <tr role="row"><th role="rowheader" scope="row">2025.11, November 3, 2025</th><td role="cell"><span aria-hidden="true">What the developer described</span>A dedicated tool lets someone check distances on the map during a trip.</td><td role="cell"><span aria-hidden="true">What we’d look for in a similar upcoming build</span>Pick a destination on the map. Can another person see what you measured and use the result to choose where to go?</td></tr>
          </tbody>
        </table>
        <p>The October example gives you a clear way to verify a repair. The November example gives you a question a hiker might ask while looking at the map. That’s why we’d spend the demo time on the latter. This is our way of choosing between two notes. Apple doesn’t list a blanket ban on fixes in its <a href="https://developer.apple.com/app-store/getting-featured/" target="_blank" rel="noopener">featuring guidance</a>.</p>
        <p>We read the notes without testing Gaia GPS. The November 6 entry for 2025.11.1 repeats the tool description. These entries don’t establish when Gaia GPS first supported distance measurement or whether this tool works offline.</p>
      </section>
      <section id="test-the-demo">
        <h2>Try the demo on your own test build</h2>
        <p>Suppose <a href="/blog/market-research-for-founders/#segment-after-sales">the customers you want to reach</a> are day hikers who like short detours. One of them would walk another half mile each way to reach a junction. The trail curves around a pond, so the distance on foot could be quite different from a straight line.</p>
        <p>Here’s a fictional rehearsal for your own app. Use a map you know and replace the example distances with your own readings.</p>
        <ol>
          <li><strong>Show the choice.</strong> Start with the hiker’s position, the bend in the trail and the junction visible. Ask a teammate whether the junction is within half a mile on foot.</li>
          <li><strong>Show the action.</strong> Use the tool to measure from the starting point to the junction. Check whether the highlighted line follows the bend or cuts across the pond.</li>
          <li><strong>Show the result.</strong> Suppose the trail measures 0.7 miles one way. The hiker skips the detour. A straight line of 0.4 miles would suggest the opposite answer if someone mistook it for the walking distance.</li>
        </ol>
        <p>Pause the recording on the result. Can your teammate point to the two endpoints, trace the measured path and read the value and units without your help? Repeat the action from a fresh map view. Save the build number and a short recording if the result holds up.</p>
        <p>If the tool only draws a straight line, drop the walking-distance claim. Find a different task that the build actually supports or leave the nomination for another update. The tap repair alone still gives you little to show beyond the return of expected behavior.</p>
      </section>
      <section id="timing">
        <h2>Work backward from November 3</h2>
        <p>Apple publishes two lead times. We checked both on December 17, 2026. For a hypothetical November 3 release, here’s how they fit on a calendar.</p>
        <table role="table" className={styles.comparison}>
          <caption>Lead times for a November 3 release</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Planning date</th><th role="columnheader" scope="col">What Apple says</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">October 13, 21 days before release</th><td role="cell"><span aria-hidden="true">What Apple says</span>The instructions for choosing a date in <a href="https://developer.apple.com/help/app-store-connect/manage-featuring-nominations/nominate-your-app-for-featuring" target="_blank" rel="noopener">App Store Connect Help</a> recommend at least three weeks of lead time.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">October 20, 14 days before release</th><td role="cell"><span aria-hidden="true">What Apple says</span><a href="https://developer.apple.com/app-store/getting-featured/" target="_blank" rel="noopener">Apple’s editorial guide</a> asks for at least two weeks of notice. For wider consideration, it recommends submitting up to three months ahead.</td></tr>
          </tbody>
        </table>
        <p><strong>Plan to have the evidence ready before October 13</strong> so you can meet both recommendations. If the demo first works on October 18, you have 16 days left. That clears the two-week mark but misses the three-week recommendation. Neither date guarantees a place on the store.</p>
        <p>If the release is less than two weeks away and you still can’t show the result, defer the nomination. If you need a predictable date to reach people, <a href="/blog/next-acquisition-channel/#compare-channels">compare channels against the same deadline</a>.</p>
      </section>
      <section id="evidence">
        <h2>What counts as evidence at each stage?</h2>
        <p><strong>Preparation.</strong> Keep the two notes and the recording together. Write down who benefits, the change you can show, its purpose and why it matters for this release. A teammate should be able to explain why the hiker skipped the detour. All of this can happen outside App Store Connect.</p>
        <p><strong>Submission.</strong> Apple lists Account Holder, Admin, App Manager and Marketing as roles that can manage nominations. For a new feature in an existing app, the relevant type is <strong>App Enhancements</strong>. The <a href="https://developer.apple.com/help/app-store-connect/manage-featuring-nominations/nominate-your-app-for-featuring" target="_blank" rel="noopener">nomination instructions</a> cover the description, objective and priority. Check the platform, US storefront, localization and date or date range. The date uses the device’s local time zone.</p>
        <p>An individual nomination can stay in draft. A CSV import submits nominations automatically, so keep it out of a rehearsal. A record under Submitted confirms that Apple received the nomination.</p>
        <p><strong>Request for artwork.</strong> Apple may ask for promotional material while considering an app. That request leaves the selection open.</p>
        <p><strong>Placement.</strong> Look for a dated feature in the relevant storefront that identifies the update. Apple also sends notifications for certain Today tab placements. A notice that names only the app leaves open which change prompted the feature.</p>
        <p>The Gaia GPS release notes establish what the developer announced. They tell us nothing about a nomination, selection or rejection, installs or sales.</p>
      </section>
      <section id="compare-notes">
        <h2>Compare two notes before preparing a nomination</h2>
        <PlanPrompt>{"Draft a private comparison of two release notes for a US hiking app.\nA. Taps work again after opening the map layers menu.\nB. A separate tool measures distance on the map.\n\nA day hiker will walk up to half a mile each way to a junction.\nThe trail bends around a pond. We have no test recording yet.\n\nChoose one note to investigate or defer both. For each, name the\nperson, action and visible result. List what a teammate needs to\nverify on a test build, including the path measured and the units.\nDo not assume trail distance, offline access or a first-ever feature.\n\nFor a November 3 release, count back 21 and 14 days. Separate\npreparation, submission, an artwork request and confirmed placement.\nState what remains unknown. Do not predict selection or sales.\n\nUse only these notes. Do not sign in, access an account, import CSV,\ncontact anyone, submit, spend, publish or launch. Return a draft only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_update_demo_compare">Open Egbe Dashboard to compare two release notes for a demo</a>
      </aside>
    </>
  );
}
