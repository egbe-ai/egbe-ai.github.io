import { appleKeywordGroup } from "../content/blog/apple-ads-category-vs-competitor-keywords";
import { ga4PurchaseCredit } from "../content/blog/ga4-session-source-vs-purchase-credit";
import { subjectSplit } from "../content/blog/small-list-subject-line-test";
import { weeklyPrices } from "../content/blog/weekly-competitor-price-monitoring";
import { researchClaim } from "../content/blog/check-an-ai-market-research-claim";
import { taskEstimate } from "../content/blog/cost-of-one-ai-marketing-task";
import { reportTime } from "../content/blog/when-to-automate-a-weekly-marketing-report";
import { reportDates } from "../content/blog/check-ai-marketing-report-date-ranges";
import { orderLists } from "../content/blog/compare-shopify-and-ga4-orders-when-totals-match";
import { checkoutDay } from "../content/blog/when-to-count-a-stripe-checkout-payment";
import { paidRenewals } from "../content/blog/count-paid-subscription-renewals";
import { repeatWindow } from "../content/blog/compare-second-purchases-over-the-same-window";
import { purchaseGoals } from "../content/blog/google-ads-conversion-actions-for-purchase-bidding";
import { storeLocalization } from "../content/blog/localize-app-store-screenshots-or-text-first";
import { featuringNomination } from "../content/blog/app-store-featuring-nomination-for-an-update";
import { creatorQuotes } from "../content/blog/flat-fee-or-commission-for-an-app-demo";
import { cohortPayback } from "../content/blog/check-subscription-payback-from-collected-payments";
import { founderTime } from "../content/blog/compare-acquisition-costs-including-founder-time";
import { lifetimeSales } from "../content/blog/do-lifetime-sales-prove-subscription-demand";
import { directoryChoice } from "../content/blog/is-a-free-startup-directory-listing-worth-your-time";
import { waitlistBatch } from "../content/blog/size-your-first-waitlist-invite-batch";
import { storeKeywords } from "../content/blog/group-app-store-keywords-by-buyer-intent";
import { planReview } from "../content/blog/how-to-review-ai-plan-changes";
import { posterLocation } from "../content/blog/choose-a-qr-poster-location-for-an-app";
import { reviewVersion } from "../content/blog/check-competitor-reviews-by-version";
import { newsletterSwap } from "../content/blog/compare-cross-promotion-partners";
import { experimentReview } from "../content/blog/review-an-ai-marketing-experiment";
import { interviewSample } from "../content/blog/recruit-customer-interview-participants";
import { creatorDemo } from "../content/blog/choose-a-creator-for-an-app-demo";
import { newsletterQuote } from "../content/blog/newsletter-sponsorship-calculator";
import { referralLimit } from "../content/blog/referral-incentive-calculator";
import { polsiaMigration } from "../content/blog/migrate-from-polsia";
import { polsiaAlternatives } from "../content/blog/polsia-alternatives";
import { paymentSources } from "../content/blog/marketing-stack-for-ai-agents";
import { adsBudget } from "../content/blog/ai-agent-google-ads";
import { findCommunities } from "../content/blog/find-more-customers-like-your-first-buyers";
import { repeatCampaign } from "../content/blog/claude-code-for-marketing";
import { nextChannel } from "../content/blog/next-acquisition-channel";
import type { ComponentType, ReactNode } from "react";
import { byoa } from "../content/blog/bring-your-own-ai-agent";
import { onePlan } from "../content/blog/one-plan-100-codex-runs";
import { marketResearch } from "../content/blog/market-research-for-founders";

export type Post = {
  slug: string;
  title: string;
  heading?: ReactNode;
  description: string;
  category: string;
  publishedAt?: string;
  modifiedAt?: string;
  minutes: number;
  cover: { url: string; width: number; height: number; alt: string; illustration: string; listingOnly?: boolean };
  sections: readonly (readonly [string, string])[];
  Content: ComponentType;
};

export const previewDrafts = process.env.NODE_ENV === "development" || process.env.BLOG_PREVIEW_DRAFTS === "1";
export const posts: readonly Post[] = [appleKeywordGroup, ga4PurchaseCredit, subjectSplit, weeklyPrices, researchClaim, reportTime, taskEstimate, checkoutDay, orderLists, reportDates, purchaseGoals, repeatWindow, paidRenewals, creatorQuotes, featuringNomination, storeLocalization, lifetimeSales, founderTime, cohortPayback, storeKeywords, waitlistBatch, directoryChoice, planReview, newsletterSwap, reviewVersion, posterLocation, referralLimit, newsletterQuote, creatorDemo, interviewSample, experimentReview, nextChannel, repeatCampaign, findCommunities, adsBudget, paymentSources, polsiaAlternatives, polsiaMigration, marketResearch, onePlan, byoa].filter((post) => post.publishedAt || previewDrafts);

export function postPath(post: Pick<Post, "slug">) {
  return `/blog/${post.slug}/`;
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
