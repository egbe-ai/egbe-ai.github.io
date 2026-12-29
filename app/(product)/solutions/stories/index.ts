import type { SolutionId } from "../../../../lib/solutions";
import type { Story } from "./schema";
import freeTools from "./free-tools";
import tiktokReels from "./tiktok-reels";
import youtubeVideos from "./youtube-videos";
import xThreads from "./x-threads";
import seoContent from "./seo-content";
import googleSearchAds from "./google-search-ads";
import adSpend from "./ad-spend";
import metaAds from "./meta-ads";
import redditAds from "./reddit-ads";
import openaiAds from "./openai-ads";
import campaignLandingPages from "./campaign-landing-pages";
import linkedinAds from "./linkedin-ads";
import channelResearch from "./channel-research";
import competitorAds from "./competitor-ads";
import customerReviews from "./customer-reviews";
import keywordResearch from "./keyword-research";
import marketExpansion from "./market-expansion";
import competitorMonitoring from "./competitor-monitoring";
import pricingResearch from "./pricing-research";
import growthReview from "./growth-review";

export const stories = {
  "free-tools": freeTools,
  "tiktok-reels": tiktokReels,
  "youtube-videos": youtubeVideos,
  "x-threads": xThreads,
  "seo-content": seoContent,
  "google-search-ads": googleSearchAds,
  "ad-spend": adSpend,
  "meta-ads": metaAds,
  "reddit-ads": redditAds,
  "openai-ads": openaiAds,
  "campaign-landing-pages": campaignLandingPages,
  "linkedin-ads": linkedinAds,
  "channel-research": channelResearch,
  "competitor-ads": competitorAds,
  "customer-reviews": customerReviews,
  "keyword-research": keywordResearch,
  "market-expansion": marketExpansion,
  "competitor-monitoring": competitorMonitoring,
  "growth-review": growthReview,
  "pricing-research": pricingResearch,
} satisfies Record<Exclude<SolutionId, "reddit-marketing">, Story>;
