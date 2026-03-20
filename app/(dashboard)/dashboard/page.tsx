import { mockKPIData, mockInstagramPosts, mockNewsArticles, mockCompetitors } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUp,
  TrendingDown,
  Eye,
  Heart,
  Users,
  Radio,
  Instagram,
  Calendar,
  BarChart3,
  Newspaper,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

function formatNumber(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}

export default function DashboardPage() {
  const scheduledPosts = mockInstagramPosts.filter((p) => p.status === "Scheduled");
  const recentNews = mockNewsArticles.slice(0, 4);
  const topCompetitors = mockCompetitors.slice(0, 3);

  const kpiCards = [
    {
      title: "Total Impressions",
      value: formatNumber(mockKPIData.totalImpressions),
      change: "+12.5%",
      positive: true,
      icon: Eye,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      title: "Engagement Rate",
      value: `${mockKPIData.engagementRate}%`,
      change: "+0.8%",
      positive: true,
      icon: Heart,
      color: "text-pink-400",
      bg: "bg-pink-500/10",
    },
    {
      title: "Follower Growth",
      value: `+${formatNumber(mockKPIData.followerGrowth)}`,
      change: "+18.2%",
      positive: true,
      icon: Users,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Total Reach",
      value: formatNumber(mockKPIData.reach),
      change: "-2.1%",
      positive: false,
      icon: Radio,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
  ];

  const quickLinks = [
    { href: "/instagram", label: "Instagram Manager", icon: Instagram, description: "Manage posts & schedule content", color: "bg-purple-500/10 text-purple-400" },
    { href: "/analytics", label: "Analytics", icon: BarChart3, description: "View performance metrics", color: "bg-blue-500/10 text-blue-400" },
    { href: "/calendar", label: "Content Calendar", icon: Calendar, description: "Plan your content schedule", color: "bg-emerald-500/10 text-emerald-400" },
    { href: "/news", label: "News Feed", icon: Newspaper, description: "Latest industry news", color: "bg-amber-500/10 text-amber-400" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--foreground)]">Dashboard Overview</h1>
        <p className="text-[var(--muted-foreground)] mt-1">
          Welcome back! Here&apos;s what&apos;s happening with your content.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-[var(--muted-foreground)]">{kpi.title}</p>
                  <div className={`p-2 rounded-lg ${kpi.bg}`}>
                    <Icon size={16} className={kpi.color} />
                  </div>
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-bold">{kpi.value}</span>
                  <span className={`flex items-center gap-1 text-xs font-medium ${kpi.positive ? "text-emerald-400" : "text-red-400"}`}>
                    {kpi.positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {kpi.change}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Links + Scheduled Posts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Quick Navigation */}
        <div className="xl:col-span-2">
          <h2 className="text-base font-semibold mb-3">Quick Navigation</h2>
          <div className="grid grid-cols-2 gap-3">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link key={link.href} href={link.href}>
                  <Card className="hover:border-[var(--primary)]/50 transition-colors cursor-pointer h-full">
                    <CardContent className="p-4">
                      <div className={`inline-flex p-2 rounded-lg ${link.color} mb-3`}>
                        <Icon size={18} />
                      </div>
                      <p className="font-medium text-sm">{link.label}</p>
                      <p className="text-xs text-[var(--muted-foreground)] mt-1">{link.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Upcoming Posts */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold">Upcoming Posts</h2>
            <Link href="/instagram" className="text-xs text-[var(--primary)] hover:underline flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <Card>
            <CardContent className="p-0 divide-y divide-[var(--border)]">
              {scheduledPosts.slice(0, 3).map((post) => (
                <div key={post.id} className="p-4 flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex-shrink-0"
                    style={{ backgroundColor: post.imageColor + "33", border: `1px solid ${post.imageColor}44` }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{post.caption.substring(0, 50)}...</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="purple" className="text-xs">{post.postType}</Badge>
                      <span className="text-xs text-[var(--muted-foreground)]">
                        {post.scheduledDate ? new Date(post.scheduledDate).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "TBD"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* News + Competitors */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent News */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold">Latest News</h2>
            <Link href="/news" className="text-xs text-[var(--primary)] hover:underline flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <Card>
            <CardContent className="p-0 divide-y divide-[var(--border)]">
              {recentNews.map((article) => (
                <div key={article.id} className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium leading-snug">{article.headline}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-xs text-[var(--muted-foreground)]">{article.source}</span>
                        <Badge variant="outline" className="text-xs">{article.category}</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Top Competitors */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold">Top Competitors</h2>
            <Link href="/competitors" className="text-xs text-[var(--primary)] hover:underline flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <Card>
            <CardContent className="p-0 divide-y divide-[var(--border)]">
              {topCompetitors.map((comp) => (
                <div key={comp.id} className="p-4 flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                    style={{ backgroundColor: comp.avatarColor }}
                  >
                    {comp.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{comp.name}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">{comp.handle} · {comp.platform}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{formatNumber(comp.followers)}</p>
                    <p className={`text-xs flex items-center justify-end gap-0.5 ${comp.trend === "up" ? "text-emerald-400" : comp.trend === "down" ? "text-red-400" : "text-[var(--muted-foreground)]"}`}>
                      {comp.trend === "up" ? <TrendingUp size={10} /> : comp.trend === "down" ? <TrendingDown size={10} /> : null}
                      {comp.trend === "up" ? "+" : ""}{comp.trendValue}%
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
