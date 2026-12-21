import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "choose-a-creator-for-an-app-demo";

export const creatorDemo: Post = {
  slug,
  title: "How to choose a creator for an app demo",
  description: "Compare two creator media kits and two 30-second scripts for the same music app. See when the smaller channel wins and when to wait for better evidence.",
  category: "Campaign testing",
  publishedAt: "2026-12-21",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "The same four bars start again while both hands stay on the guitar.",
  },
  sections: [
    ["demo-scripts", "Demo scripts"],
    ["media-kits", "Media kits"],
    ["check-the-percentage", "Check the percentage"],
    ["before-booking", "Before booking"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Your first paying customers use your music app to practice four bars of a song without restarting the whole track. You can sponsor one video. A tech reviewer has 40,000 subscribers. A guitar teacher has 9,000. Who should get the brief?</p>
        <p><strong>Pick the guitar teacher if the video shows the hard part of the song getting easier to practice and you can verify the audience figures below.</strong> If the teacher can only tell you where subscribers live, hold the decision. In this example, a single ambiguous percentage changes the answer.</p>
      <section id="demo-scripts">
        <h2>Decide what the viewer needs to see</h2>
        <p>Write down the moment that made the app worth paying for. If you’re still working that out, <a href="/blog/find-more-customers-like-your-first-buyers/#search-by-problem">trace the problem back to a buyer’s last attempt</a>. For this fictional practice app, the guitarist can mark a short section of a recording, slow it down and have it play again automatically.</p>
        <p>Give both creators the same test. In 30 seconds, can a viewer see which part is difficult, how to set up the loop and what happens on the second pass? Assume the same fee, format and usage rights. The example uses an original guitar recording the creator can demonstrate.</p>
        <p>Here are two proposed scripts for a paid demo. Both start with a spoken and visible sponsorship disclosure. The <a href="https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers" target="_blank" rel="noopener">FTC’s guidance for video endorsements</a> explains why the disclosure belongs in the video itself.</p>
        <table role="table" className={styles.comparison}>
          <caption>Two scripts for the same 30-second demo</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Time</th><th role="columnheader" scope="col">Tech reviewer</th><th role="columnheader" scope="col">Guitar teacher</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">0–5 seconds</th><td role="cell"><span aria-hidden="true">Tech reviewer</span>Disclose the sponsorship. Show a phone with a song paused just before a fast chord change.</td><td role="cell"><span aria-hidden="true">Guitar teacher</span>Disclose the sponsorship. Play the tricky chord change once at full speed.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">5–15 seconds</th><td role="cell"><span aria-hidden="true">Tech reviewer</span>Show the waveform. Drag the handles around bars five through eight and tap 75% speed.</td><td role="cell"><span aria-hidden="true">Guitar teacher</span>Put the same four bars on screen. Mark the start and end and slow the recording to 75%.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">15–25 seconds</th><td role="cell"><span aria-hidden="true">Tech reviewer</span>Show the playhead jumping back to bar five. Let the viewer hear the phrase start again.</td><td role="cell"><span aria-hidden="true">Guitar teacher</span>Play along slowly. Keep both hands on the guitar as the app starts the phrase again.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">25–30 seconds</th><td role="cell"><span aria-hidden="true">Tech reviewer</span>Freeze on the loop controls so viewers can see how to set their own.</td><td role="cell"><span aria-hidden="true">Guitar teacher</span>Finish the second pass. Show the phone still on the stand, untouched.</td></tr>
          </tbody>
        </table>
        <p>Both scripts show the feature. The reviewer makes the controls easier to see. The teacher can demonstrate why the automatic restart matters when both hands are busy. If buyers told you they couldn’t find the loop controls, the reviewer would have a stronger case.</p>
      </section>
      <section id="media-kits">
        <h2>Compare the media kits on the same basis</h2>
        <p>The two fictional kits below each cover <strong>one comparable sponsored tutorial during its first seven days</strong>. Both include a separate estimate of where the distinct viewers of that video were located. No creator or platform supplied these numbers.</p>
        <table role="table" className={styles.comparison}>
          <caption>Audience estimates for one sponsored video per creator</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Reported figure</th><th role="columnheader" scope="col">Tech reviewer</th><th role="columnheader" scope="col">Guitar teacher</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Channel subscribers</th><td role="cell"><span aria-hidden="true">Tech reviewer</span>40,000</td><td role="cell"><span aria-hidden="true">Guitar teacher</span>9,000</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Video views</th><td role="cell"><span aria-hidden="true">Tech reviewer</span>12,000</td><td role="cell"><span aria-hidden="true">Guitar teacher</span>5,000</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Estimated unique viewers</th><td role="cell"><span aria-hidden="true">Tech reviewer</span>5,000</td><td role="cell"><span aria-hidden="true">Guitar teacher</span>2,500</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Views per unique viewer</th><td role="cell"><span aria-hidden="true">Tech reviewer</span>12,000 ÷ 5,000 = 2.4</td><td role="cell"><span aria-hidden="true">Guitar teacher</span>5,000 ÷ 2,500 = 2.0</td></tr>
            <tr role="row"><th role="rowheader" scope="row">US share of those unique viewers</th><td role="cell"><span aria-hidden="true">Tech reviewer</span>25%</td><td role="cell"><span aria-hidden="true">Guitar teacher</span>60%</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Estimated US viewers</th><td role="cell"><span aria-hidden="true">Tech reviewer</span>5,000 × 25% = <strong>1,250</strong></td><td role="cell"><span aria-hidden="true">Guitar teacher</span>2,500 × 60% = <strong>1,500</strong></td></tr>
          </tbody>
        </table>
        <p>A person who watches three times can add three views but counts once in the distinct audience estimate. <a href="https://support.google.com/youtube/answer/7577916?hl=en" target="_blank" rel="noopener">YouTube explains how it estimates unique viewers</a>, including repeat viewing across devices. The averages above can’t tell you how many people watched twice.</p>
        <p>The smaller channel’s example reached an estimated 250 more US viewers. It also offered the hands-free demonstration. <strong>Shortlist the teacher for that script.</strong> One previous video gives you a comparison point. It can’t predict how many viewers will buy your app or even reach the second pass.</p>
      </section>
      <section id="check-the-percentage">
        <h2>What if the 60% means something else?</h2>
        <p>Suppose the teacher’s screenshot actually says 60% of <strong>watch time</strong> came from the US. A few people watching for longer can account for a large share of minutes. <a href="https://support.google.com/youtube/answer/9314416?hl=en" target="_blank" rel="noopener">YouTube’s audience guide</a> describes its Top geographies report in terms of watch time and notes that some geographic data may be limited.</p>
        <p>Cross out the teacher’s 1,500. Leave the US viewer estimate blank. You still know what would change your choice.</p>
        <p><strong>1,250 ÷ 2,500 = 50%.</strong> The teacher needs more than half of those unique viewers to be in the US to beat the reviewer on that measure. At 40% the teacher would have 1,000. At 50% the two examples tie.</p>
        <p>If your requirement is evidence of at least 1,250 US viewers on a comparable video, only the reviewer currently clears it. Keep the teacher’s script as your preferred demonstration, but pause that booking until you have a matching audience estimate. If the estimate isn’t available, choose the reviewer for a controls-first demo or pass on both. Never substitute the country split of channel subscribers.</p>
      </section>
      <section id="before-booking">
        <h2>Write the decision before booking</h2>
        <p>For each offer, save the clip, the audience definition, the reporting dates and the part of the demonstration you’d insist on keeping. A media kit with only a best-ever clip leaves you with a weak comparison. Look for another similar tutorial before committing.</p>
        <p>Once you have a choice, <a href="/blog/next-acquisition-channel/#compare-channels">check the timing against your test window</a>. You can use Egbe’s <a href="https://docs.egbe.ai/reference/capabilities/#market-and-acquisition" target="_blank" rel="noopener">Market and acquisition playbook</a> to review anonymous summaries in your project chat. Check <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">service access and costs</a> before requesting new research.</p>
        <PlanPrompt>{"Draft a comparison of two paid demos for a guitar practice app. Use only\nthese fictional notes. Both offers have the same fee and video format.\nEach kit covers one sponsored tutorial over its first seven days.\nReviewer — 40,000 subscribers, 12,000 views, 5,000 unique viewers,\n25% of unique viewers in the US. Close-up of four bars looping at 75%.\nTeacher — 9,000 subscribers, 5,000 views, 2,500 unique viewers,\n60% of unique viewers in the US. Both hands stay on the guitar as the\nsame four bars repeat. Both scripts disclose the sponsorship up front.\n\nCompare the scripts and calculate views per viewer and US viewers.\nRequire evidence for at least 1,250 US viewers. Reconsider if the 60%\nturns out to be watch time. Show the tie point, what remains unknown\nand a reason to pass. No external calls, creator contact, spending,\nbookings, publishing or launch. Return a private draft only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_creator_demo_compare">Open Egbe Dashboard to compare two creator demos</a>
      </aside>
    </>
  );
}
