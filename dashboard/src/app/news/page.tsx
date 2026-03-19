"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Newspaper,
  Search,
  ExternalLink,
  RefreshCw,
  Clock,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Topic = "all" | "tools" | "research" | "business" | "community" | "trends";

interface NewsItem {
  id: string;
  headline: string;
  source: string;
  sourceUrl: string;
  publishDate: string;
  summary: string;
  topic: Exclude<Topic, "all">;
  readTime: number;
  isNew: boolean;
}

const mockNews: NewsItem[] = [
  {
    id: "1",
    headline: "Meta Introduces New AI-Powered Content Scheduling Tools for Creators",
    source: "Social Media Today",
    sourceUrl: "#",
    publishDate: "2026-03-19T08:30:00",
    summary: "Meta has unveiled a suite of AI-powered tools designed to help content creators schedule and optimize their posts across Instagram and Facebook. The new features include predictive best-time-to-post analysis and automated caption suggestions.",
    topic: "tools",
    readTime: 4,
    isNew: true,
  },
  {
    id: "2",
    headline: "Study: Short-Form Video Content Drives 3x More Engagement Than Static Posts",
    source: "Content Marketing Institute",
    sourceUrl: "#",
    publishDate: "2026-03-19T06:15:00",
    summary: "A comprehensive study analyzing over 10 million social media posts found that short-form video content (under 60 seconds) consistently outperforms static image posts by a factor of three in terms of overall engagement metrics.",
    topic: "research",
    readTime: 6,
    isNew: true,
  },
  {
    id: "3",
    headline: "TikTok Announces Creator Fund 2.0 With Improved Revenue Sharing",
    source: "The Verge",
    sourceUrl: "#",
    publishDate: "2026-03-19T05:00:00",
    summary: "TikTok has announced a revamped Creator Fund program with significantly improved revenue sharing terms for qualifying creators. The new program promises higher per-view payouts and additional bonuses for consistent posting.",
    topic: "business",
    readTime: 5,
    isNew: true,
  },
  {
    id: "4",
    headline: "YouTube Rolls Out Enhanced Analytics Dashboard for Content Creators",
    source: "YouTube Blog",
    sourceUrl: "#",
    publishDate: "2026-03-18T16:00:00",
    summary: "YouTube has launched an enhanced analytics dashboard providing creators with deeper insights into audience behavior, including new metrics around retention patterns, click-through rates by thumbnail, and subscription conversion rates.",
    topic: "tools",
    readTime: 3,
    isNew: true,
  },
  {
    id: "5",
    headline: "Instagram Reaches 2.5 Billion Monthly Active Users Milestone",
    source: "TechCrunch",
    sourceUrl: "#",
    publishDate: "2026-03-18T12:30:00",
    summary: "Instagram has officially crossed the 2.5 billion monthly active users milestone, with the platform attributing growth to increased engagement with Reels and the expansion of shopping features in emerging markets.",
    topic: "business",
    readTime: 4,
    isNew: false,
  },
  {
    id: "6",
    headline: "New Research Reveals Optimal Posting Times for B2B Content on LinkedIn",
    source: "HubSpot Research",
    sourceUrl: "#",
    publishDate: "2026-03-18T10:00:00",
    summary: "HubSpot's latest research report identifies optimal posting windows for B2B content on LinkedIn, with Tuesday and Thursday mornings showing the highest engagement rates. The study analyzed data from over 50,000 business accounts.",
    topic: "research",
    readTime: 7,
    isNew: false,
  },
  {
    id: "7",
    headline: "Creator Economy Expected to Reach $500 Billion by 2030, Report Finds",
    source: "Bloomberg",
    sourceUrl: "#",
    publishDate: "2026-03-17T14:00:00",
    summary: "A new market research report projects the global creator economy will reach $500 billion in value by 2030, driven by accelerating brand partnership deals, platform monetization features, and increasing direct-to-fan revenue models.",
    topic: "business",
    readTime: 5,
    isNew: false,
  },
  {
    id: "8",
    headline: "Canva Launches AI Video Generation Tool Integrated with Social Platforms",
    source: "Design Tools Daily",
    sourceUrl: "#",
    publishDate: "2026-03-17T11:30:00",
    summary: "Canva has launched an AI-powered video generation tool that allows creators to produce professional-quality videos from text prompts, with direct integration to Instagram, TikTok, and YouTube for seamless publishing.",
    topic: "tools",
    readTime: 4,
    isNew: false,
  },
  {
    id: "9",
    headline: "Creator Community Advocacy Group Calls for Better Platform Transparency",
    source: "Creator Economy Report",
    sourceUrl: "#",
    publishDate: "2026-03-17T09:00:00",
    summary: "A coalition of content creators has published an open letter to major social platforms calling for greater algorithmic transparency, clearer monetization policies, and improved appeals processes for content moderation decisions.",
    topic: "community",
    readTime: 5,
    isNew: false,
  },
  {
    id: "10",
    headline: "Authenticity Over Polish: Gen Z Audiences Prefer Unfiltered Creator Content",
    source: "Morning Consult",
    sourceUrl: "#",
    publishDate: "2026-03-16T15:00:00",
    summary: "A new survey of Gen Z consumers reveals a strong preference for authentic, unfiltered content over highly produced brand content. 73% of respondents indicated they trust creators who show 'behind the scenes' content more than those who only post polished material.",
    topic: "trends",
    readTime: 6,
    isNew: false,
  },
  {
    id: "11",
    headline: "Metricool Launches Real-Time Competitor Monitoring Feature",
    source: "Metricool Blog",
    sourceUrl: "#",
    publishDate: "2026-03-16T10:30:00",
    summary: "Social media analytics platform Metricool has released a new real-time competitor monitoring feature, allowing users to track competitor posting patterns, engagement metrics, and audience growth across multiple platforms from a single dashboard.",
    topic: "tools",
    readTime: 3,
    isNew: false,
  },
  {
    id: "12",
    headline: "Algorithm Shift: Instagram Prioritizes Original Content Over Reposts",
    source: "Later Blog",
    sourceUrl: "#",
    publishDate: "2026-03-15T13:00:00",
    summary: "Instagram has confirmed significant algorithm changes that penalize accounts repeatedly reposting others' content while rewarding original creators. Accounts producing original Reels will see increased distribution in the Explore and Reels tabs.",
    topic: "trends",
    readTime: 4,
    isNew: false,
  },
];

const topics: Array<{ id: Topic; label: string }> = [
  { id: "all", label: "All Topics" },
  { id: "tools", label: "Tools" },
  { id: "research", label: "Research" },
  { id: "business", label: "Business" },
  { id: "community", label: "Community" },
  { id: "trends", label: "Trends" },
];

const topicColors: Record<Exclude<Topic, "all">, string> = {
  tools: "bg-blue-900/50 text-blue-300",
  research: "bg-purple-900/50 text-purple-300",
  business: "bg-green-900/50 text-green-300",
  community: "bg-orange-900/50 text-orange-300",
  trends: "bg-pink-900/50 text-pink-300",
};

function formatRelativeTime(dateStr: string) {
  const date = new Date(dateStr);
  const now = new Date("2026-03-19T12:00:00");
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "Yesterday";
  return `${diffDays} days ago`;
}

export default function NewsPage() {
  const [activeTopic, setActiveTopic] = useState<Topic>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1500);
  };

  const filteredNews = mockNews.filter((item) => {
    const matchesTopic = activeTopic === "all" || item.topic === activeTopic;
    const matchesSearch =
      searchQuery === "" ||
      item.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.source.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTopic && matchesSearch;
  });

  const newCount = mockNews.filter((n) => n.isNew).length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Newspaper className="h-8 w-8 text-yellow-400" />
            News Consolidator
          </h1>
          <p className="text-muted-foreground mt-1">
            Latest content creation & social media news from top RSS sources
          </p>
        </div>
        <Button
          variant="outline"
          className="gap-2"
          onClick={handleRefresh}
          disabled={isRefreshing}
        >
          <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin")} />
          {isRefreshing ? "Refreshing..." : "Refresh Feed"}
        </Button>
      </div>

      {/* Search and Stats */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search headlines, sources..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>{filteredNews.length} articles</span>
          {newCount > 0 && (
            <Badge variant="info" className="gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              {newCount} new
            </Badge>
          )}
        </div>
      </div>

      {/* Topic Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />
        {topics.map((topic) => (
          <button
            key={topic.id}
            onClick={() => setActiveTopic(topic.id)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
              activeTopic === topic.id
                ? "border-yellow-500 text-yellow-400 bg-yellow-900/20"
                : "border-[hsl(217.2_32.6%_17.5%)] text-muted-foreground hover:text-foreground hover:border-[hsl(217.2_32.6%_30%)]"
            )}
          >
            {topic.label}
          </button>
        ))}
      </div>

      {/* News Feed */}
      <div className="space-y-3">
        {filteredNews.map((item) => (
          <Card
            key={item.id}
            className={cn(
              "hover:border-yellow-700/50 transition-colors",
              item.isNew && "border-blue-800/50"
            )}
          >
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <span
                      className={cn(
                        "text-xs font-medium px-2 py-0.5 rounded-full",
                        topicColors[item.topic]
                      )}
                    >
                      {item.topic.charAt(0).toUpperCase() + item.topic.slice(1)}
                    </span>
                    {item.isNew && (
                      <Badge variant="info" className="text-xs py-0">New</Badge>
                    )}
                    <div className="flex items-center gap-1 text-xs text-muted-foreground ml-auto">
                      <Clock className="h-3 w-3" />
                      {item.readTime} min read
                    </div>
                  </div>

                  <h3 className="font-semibold text-base text-foreground mb-2 leading-snug">
                    {item.headline}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {item.summary}
                  </p>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded-full bg-secondary flex items-center justify-center">
                        <Newspaper className="h-2.5 w-2.5 text-muted-foreground" />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground">
                        {item.source}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {formatRelativeTime(item.publishDate)}
                    </span>
                    <a
                      href={item.sourceUrl}
                      className="ml-auto flex items-center gap-1 text-xs text-yellow-400 hover:text-yellow-300 transition-colors"
                    >
                      Read more
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredNews.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Newspaper className="h-12 w-12 text-muted-foreground mb-3" />
          <p className="text-muted-foreground">No articles found</p>
          <p className="text-sm text-muted-foreground">
            Try adjusting your search or filter
          </p>
        </div>
      )}

      {/* RSS Sources Info */}
      <Card>
        <CardContent className="p-4">
          <p className="text-xs text-muted-foreground font-medium mb-2">RSS Sources</p>
          <div className="flex flex-wrap gap-2">
            {["Social Media Today", "Content Marketing Institute", "TechCrunch", "The Verge", "Later Blog", "HubSpot Research", "Creator Economy Report", "Morning Consult"].map((source) => (
              <span key={source} className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                {source}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
