// Instagram Post Types
export type PostType = "Reel" | "Story" | "Post" | "Carousel";
export type PostStatus = "Scheduled" | "Draft" | "Published" | "Backlog";

export interface InstagramPost {
  id: string;
  caption: string;
  postType: PostType;
  status: PostStatus;
  scheduledDate?: string;
  publishedDate?: string;
  notes?: string;
  imageColor: string;
  likes?: number;
  comments?: number;
  reach?: number;
}

// Analytics Types
export interface KPIData {
  totalImpressions: number;
  engagementRate: number;
  followerGrowth: number;
  reach: number;
}

export interface DailyEngagement {
  day: string;
  engagement: number;
  impressions: number;
}

export interface FollowerGrowth {
  date: string;
  followers: number;
}

export interface TopPost {
  id: string;
  caption: string;
  platform: string;
  impressions: number;
  engagement: number;
  imageColor: string;
}

// Calendar Types
export type Platform = "Instagram" | "YouTube" | "TikTok" | "Twitter";

export interface CalendarPost {
  id: string;
  title: string;
  platform: Platform;
  date: string;
  time: string;
  type: PostType;
  status: PostStatus;
}

// Competitor Types
export interface Competitor {
  id: string;
  name: string;
  handle: string;
  platform: Platform;
  followers: number;
  engagementRate: number;
  postsPerWeek: number;
  lastPostDate: string;
  trend: "up" | "down" | "neutral";
  trendValue: number;
  avatarColor: string;
}

export interface CompetitorPost {
  id: string;
  competitorId: string;
  caption: string;
  type: PostType;
  date: string;
  likes: number;
  comments: number;
}

// News Types
export type NewsCategory = "Tools" | "Research" | "Business" | "Industry";

export interface NewsArticle {
  id: string;
  headline: string;
  source: string;
  publishedAt: string;
  summary: string;
  category: NewsCategory;
  url: string;
  sourceColor: string;
}
