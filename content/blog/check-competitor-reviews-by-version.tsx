import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "check-competitor-reviews-by-version";

export const reviewVersion: Post = {
  slug,
  title: "Can you use an old app review to compare your product with a competitor?",
  description: "Check two Sonos reports against release notes, spot a comparison that no longer holds and plan a 15-minute test for a claim you can show in your own demo.",
  category: "Customer research",
  publishedAt: "2026-12-22",
  minutes: 6,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "May and June releases have different timer evidence. The two playback times are still blank.",
  },
  sections: [
    ["check-the-version", "Check the version"],
    ["separate-the-tasks", "Separate the tasks"],
    ["test-the-claim", "Test the claim"],
    ["demo-checklist", "Demo checklist"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>You sell an audio app for people who listen to stories in bed. You’ve found a complaint about a missing sleep timer in the Sonos app. Your demo opens with a tempting line. “Unlike Sonos, we can stop playback after you fall asleep.”</p>
        <p><strong>Cut that line.</strong> Sonos documents a sleep timer. And stopping a story after 15 minutes is a different promise from knowing when someone falls asleep. You have two claims to check before you record a single screen.</p>
      <section id="check-the-version">
        <h2>Find the version behind the complaint</h2>
        <p>A <a href="https://www.reddit.com/r/AppStoreOptimization/comments/1y6qmad/new_solo_dev_here_what_do_people_actually_use_to/" target="_blank" rel="noopener">solo developer’s question about reading thousands of reviews</a> gets at a practical problem. Which complaints deserve a closer look? A tool like <a href="https://applens.co/competitor-review-analysis" target="_blank" rel="noopener">AppLens</a> groups store reviews by topic and compares the share of complaints. Once you pick a topic for your demo, look for the evidence that would make you drop the comparison.</p>
        <p>Here are two public posts from the Sonos community. These are individual accounts, separate from the store reviews a tool might summarize. The dates below come from <a href="https://support.sonos.com/en/article/release-notes-sonos-app-updates" target="_blank" rel="noopener">Sonos release notes</a> and refer to software releases.</p>
        <table role="table" className={styles.comparison}>
          <caption>Two reports about different releases of the Sonos app</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Release</th><th role="columnheader" scope="col">What someone reported</th><th role="columnheader" scope="col">What you can say</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">80.0, May 7, 2024</th><td role="cell"><span aria-hidden="true">What someone reported</span>After updating, <a href="https://en.community.sonos.com/general-feedback-and-conversation-229090/revert-app-on-app-store-6892163?postid=16772233" target="_blank" rel="noopener">one listener couldn’t find the sleep timer at bedtime</a>.</td><td role="cell"><span aria-hidden="true">What you can say</span>One person had trouble finding it in that release. Both mobile platforms had an 80.0 release. Leave the platform unknown.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">iOS 80.02.04, June 4, 2024</th><td role="cell"><span aria-hidden="true">What someone reported</span><a href="https://en.community.sonos.com/controllers-music-services-229131/local-time-setting-and-alarms-6895033" target="_blank" rel="noopener">Another listener reported the timer was back</a> and still had trouble setting local time for alarms.</td><td role="cell"><span aria-hidden="true">What you can say</span>Sonos lists sleep timer settings among the additions in that update. Drop the claim that Sonos lacks a sleep timer.</td></tr>
          </tbody>
        </table>
        <p>To check this yourself, search the release notes for <strong>80.02.04</strong>. The Android build listed alongside it is <strong>80.02.07</strong>. Keep the two numbers separate. Then open the <a href="https://support.sonos.com/en/article/set-a-sleep-timer-on-sonos" target="_blank" rel="noopener">Sonos sleep timer instructions</a>. They describe choosing a duration from the Now Playing menu and checking the time left.</p>
        <p>A help page tells you what the product supports. It can’t tell you whether the control was easy to find on a particular phone. That leaves a useful question for your own demo. Can a listener set a timer and see that it’s running without leaving the story?</p>
      </section>
      <section id="separate-the-tasks">
        <h2>Keep three different jobs separate</h2>
        <p>Imagine tagging both posts “time problem.” You could easily read the second one as another missing timer report. Split the tasks first.</p>
        <table role="table" className={styles.comparison}>
          <caption>Three tasks that depend on time</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">A listener wants to…</th><th role="columnheader" scope="col">Check this feature</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Stop the story in 15 minutes</th><td role="cell"><span aria-hidden="true">Check this feature</span>Sleep timer</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Set the correct local time</th><td role="cell"><span aria-hidden="true">Check this feature</span>Clock or time zone settings</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Start music at 7 a.m.</th><td role="cell"><span aria-hidden="true">Check this feature</span>Alarm</td></tr>
          </tbody>
        </table>
        <p>The second report challenges the claim about a missing sleep timer even though the writer still describes a problem with the clock. Counting every mention of an alarm as a timer complaint would reverse the meaning of that post.</p>
        <p>If a review gives no version, write <strong>unknown</strong>. A posting date alone won’t tell you which build was installed. Keep the task as a clue, look for a dated release entry and check current instructions. If you still can’t tie the report to a build, leave it out of a version comparison. The same rule applies when an Android report is your only evidence for an iPhone demo.</p>
      </section>
      <section id="test-the-claim">
        <h2>Check the sentence you want to show</h2>
        <p>Here’s a fictional release check for your own iPhone app, version <strong>1.4.2, build 87</strong>. The demo would show the phone speaker playing a downloaded story. No one has run this example.</p>
        <ol>
          <li>Record the app version, build, phone model, iOS version and audio output. Pick a story with at least 30 minutes remaining. Start from the same point each time.</li>
          <li>With the timer off, let it play for 16 minutes. If it stops early, you have no reliable comparison. Check the recording and playback first.</li>
          <li>Restart from the same point. Set the sleep timer to 15 minutes and start a stopwatch when you confirm. Check whether the player shows time remaining. Keep the phone and audio output the same as in the first run.</li>
          <li>Record when playback stops and whether it stays stopped through minute 16. For this demo, decide in advance that the stop must fall between 14:55 and 15:05. That five-second allowance on either side is your test rule.</li>
          <li>Repeat the timed run once. If either attempt misses the window, the counter is missing or playback resumes, hold the full claim. Mark any interruption as inconclusive and repeat that run before recording the demo.</li>
        </ol>
        <p><strong>Only after both timed attempts and the comparison pass</strong>, a line you could show alongside the recording is “In version 1.4.2 on this iPhone, I set a 15-minute timer, watched it count down and the story stopped.” If you haven’t run the check, keep that line in your test notes. A phone speaker test leaves Bluetooth playback unverified.</p>
      </section>
      <section id="demo-checklist">
        <h2>Copy this check for your next demo</h2>
        <p>Fill in the right column before approving the script. Here’s where our example stands today.</p>
        <table role="table" className={styles.comparison}>
          <caption>Evidence for a demo of the sleep timer in build 87</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Evidence to record</th><th role="columnheader" scope="col">Example decision</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Claim to challenge</th><td role="cell"><span aria-hidden="true">Example decision</span>Sonos lacks a sleep timer. Reject.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Earlier observation and missing detail</th><td role="cell"><span aria-hidden="true">Example decision</span>80.0, listener couldn’t find the timer, platform unknown.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Later evidence</th><td role="cell"><span aria-hidden="true">Example decision</span>iOS 80.02.04 added timer settings. Current instructions describe the control.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Own version and setup</th><td role="cell"><span aria-hidden="true">Example decision</span>1.4.2 build 87, iPhone speaker, downloaded story. Device and OS details pending.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Timer off, same starting point</th><td role="cell"><span aria-hidden="true">Example decision</span>Untested. Playback must continue through minute 16.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Two 15-minute timer runs, same starting point</th><td role="cell"><span aria-hidden="true">Example decision</span>Untested. Start the stopwatch when you confirm the timer. Each must show a countdown, stop at 14:55–15:05 and stay stopped through minute 16. Repeat interrupted runs.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Demo decision</th><td role="cell"><span aria-hidden="true">Example decision</span>Hold until the control and both timed runs pass. Describe only this tested setup.</td></tr>
          </tbody>
        </table>
        <p>Even a successful playback test tells you little about why someone paid. If that’s your next decision, <a href="/blog/market-research-for-founders/#segment-after-sales">check the reason your first customers bought</a>. To test whether someone else can find the control, <a href="/blog/recruit-customer-interview-participants/">plan interviews outside your network</a>.</p>
        <p>For a second look, give your agent in Egbe just the evidence you have. Leave names and profiles out.</p>
        <PlanPrompt>{"Review a proposed demo line using only these notes. Return a private\ndraft. Do not fetch reviews, run a test, contact anyone, spend money,\npublish or launch.\n\nProposed line — Unlike Sonos, we stop playback when you fall asleep.\nA listener could not find a sleep timer in 80.0, released May 7, 2024.\nPlatform unknown. Another reported its return in 80.02.04 but still\nhad a clock issue affecting alarms. Sonos lists timer settings in\niOS 80.02.04, released June 4, 2024. Current help explains the timer.\nOur fictional iPhone app is 1.4.2 build 87. No playback results yet.\n\nSeparate sleep timer, clock and alarm evidence. Mark any missing\nversion or platform unknown. Decide what to cut now and why.\nPlan a 16-minute comparison with the timer off and two runs with\na 15-minute timer. Require a visible countdown, a stop within five\nseconds of 15 minutes and no restart through minute 16.\nDraft one sentence for the demo only if the evidence supports it.\nOtherwise mark it on hold and show the exact observations needed."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_check_demo_claim">Open Egbe Dashboard to check a demo claim</a>
      </aside>
    </>
  );
}
