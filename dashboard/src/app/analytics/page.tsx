"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Eye,
  Heart,
  Users,
  MessageCircle,
  Calendar,
  ChevronDown,
} from "lucide-react";

const impressionsData = [
  { date: "Mar 1", instagram: 12400, youtube: 8200, total: 20600 },
  { date: "Mar 4", instagram: 15300, youtube: 9100, total: 24400 },
  { date: "Mar 7", instagram: 11200, youtube: 7800, total: 19000 },
  { date: "Mar 10", instagram: 18900, youtube: 12400, total: 31300 },
  { date: "Mar 13", instagram: 16700, youtube: 10200, total: 26900 },
  { date: "Mar 16", instagram: 21500, youtube: 14300, total: 35800 },
  { date: "Mar 19", instagram: 19800, youtube: 13100, total: 32900 },
];

const engagementData = [
  { date: "Mar 1", rate: 3.2 },
  { date: "Mar 4", rate: 4.1 },
  { date: "Mar 7", rate: 3.8 },
  { date: "Mar 10", rate: 5.2 },
  { date: "Mar 13", rate: 4.7 },
  { date: "Mar 16", rate: 5.8 },
  { date: "Mar 19", rate: 4.9 },
];

const followerGrowthData = [
  { date: "Mar 1", instagram: 12450, youtube: 3200 },
  { date: "Mar 4", instagram: 12890, youtube: 3340 },
  { date: "Mar 7", instagram: 13200, youtube: 3410 },
  { date: "Mar 10", instagram: 13890, youtube: 3560 },
  { date: "Mar 13", instagram: 14200, youtube: 3640 },
  { date: "Mar 16", instagram: 14780, youtube: 3820 },
  { date: "Mar 19", instagram: 15100, youtube: 3950 },
];

const topPosts = [
  {
    id: "1",
    caption: "Our latest tutorial on content creation 📚",
    platform: "Instagram",
    type: "Video",
    impressions: 24500,
    engagement: 8.3,
    likes: 1890,
    comments: 142,
    date: "Mar 15",
  },
  {
    id: "2",
    caption: "Behind the scenes look at our office setup",
    platform: "YouTube",
    type: "Short",
    impressions: 18200,
    engagement: 6.9,
    likes: 1243,
    comments: 87,
    date: "Mar 12",
  },
  {
    id: "3",
    caption: "5 tips for better social media engagement",
    platform: "Instagram",
    type: "Carousel",
    impressions: 16800,
    engagement: 7.1,
    likes: 1102,
    comments: 93,
    date: "Mar 10",
  },
  {
    id: "4",
    caption: "Community spotlight: Amazing creators",
    platform: "Instagram",
    type: "Photo",
    impressions: 14200,
    engagement: 5.8,
    likes: 892,
    comments: 56,
    date: "Mar 8",
  },
  {
    id: "5",
    caption: "How we grew our following by 40% in 3 months",
    platform: "YouTube",
    type: "Video",
    impressions: 12900,
    engagement: 9.2,
    likes: 1054,
    comments: 178,
    date: "Mar 6",
  },
];

const summaryMetrics = [
  {
    label: "Total Impressions",
    value: "248.5K",
    change: "+12.4%",
    trend: "up",
    icon: Eye,
    color: "text-blue-400",
    bg: "bg-blue-900/20",
  },
  {
    label: "Engagement Rate",
    value: "4.73%",
    change: "+0.31%",
    trend: "up",
    icon: Heart,
    color: "text-pink-400",
    bg: "bg-pink-900/20",
  },
  {
    label: "Follower Growth",
    value: "+2,650",
    change: "+5.2%",
    trend: "up",
    icon: Users,
    color: "text-green-400",
    bg: "bg-green-900/20",
  },
  {
    label: "Total Comments",
    value: "3,412",
    change: "-2.1%",
    trend: "down",
    icon: MessageCircle,
    color: "text-orange-400",
    bg: "bg-orange-900/20",
  },
];

const dateRanges = ["Last 7 days", "Last 14 days", "Last 30 days", "Last 90 days"];

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[hsl(222.2_84%_5%)] border border-[hsl(217.2_32.6%_17.5%)] rounded-lg p-3 shadow-lg">
        <p className="text-xs text-muted-foreground mb-2">{label}</p>
        {payload.map((entry) => (
          <p key={entry.name} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {typeof entry.value === "number" && entry.value > 100
              ? entry.value.toLocaleString()
              : entry.value}
            {entry.name === "rate" ? "%" : ""}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState("Last 7 days");
  const [showDatePicker, setShowDatePicker] = useState(false);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <BarChart3 className="h-8 w-8 text-blue-400" />
            Analytics
          </h1>
          <p className="text-muted-foreground mt-1">
            Powered by Metricool · Social media performance metrics
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => setShowDatePicker(!showDatePicker)}
            >
              <Calendar className="h-4 w-4" />
              {dateRange}
              <ChevronDown className="h-4 w-4" />
            </Button>
            {showDatePicker && (
              <div className="absolute right-0 top-full mt-1 bg-[hsl(222.2_84%_5%)] border border-[hsl(217.2_32.6%_17.5%)] rounded-lg shadow-lg z-10 w-48">
                {dateRanges.map((range) => (
                  <button
                    key={range}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-secondary transition-colors first:rounded-t-lg last:rounded-b-lg"
                    onClick={() => {
                      setDateRange(range);
                      setShowDatePicker(false);
                    }}
                  >
                    {range}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryMetrics.map((metric) => {
          const Icon = metric.icon;
          const isUp = metric.trend === "up";
          return (
            <Card key={metric.label}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-lg ${metric.bg}`}>
                    <Icon className={`h-5 w-5 ${metric.color}`} />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-xs font-medium ${
                      isUp ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {isUp ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {metric.change}
                  </div>
                </div>
                <p className="text-2xl font-bold">{metric.value}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {metric.label}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Impressions Bar Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Impressions by Platform</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={impressionsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217.2 32.6% 17.5%)" />
                <XAxis dataKey="date" tick={{ fill: "hsl(215 20.2% 65.1%)", fontSize: 12 }} />
                <YAxis tick={{ fill: "hsl(215 20.2% 65.1%)", fontSize: 12 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="instagram" name="Instagram" fill="#a855f7" radius={[4, 4, 0, 0]} />
                <Bar dataKey="youtube" name="YouTube" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Engagement Rate Line Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Engagement Rate (%)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217.2 32.6% 17.5%)" />
                <XAxis dataKey="date" tick={{ fill: "hsl(215 20.2% 65.1%)", fontSize: 12 }} />
                <YAxis tick={{ fill: "hsl(215 20.2% 65.1%)", fontSize: 12 }} tickFormatter={(v) => `${v}%`} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="rate"
                  name="rate"
                  stroke="#f43f5e"
                  strokeWidth={2}
                  dot={{ fill: "#f43f5e", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Follower Growth */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Follower Growth</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={followerGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(217.2 32.6% 17.5%)" />
              <XAxis dataKey="date" tick={{ fill: "hsl(215 20.2% 65.1%)", fontSize: 12 }} />
              <YAxis tick={{ fill: "hsl(215 20.2% 65.1%)", fontSize: 12 }} tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line type="monotone" dataKey="instagram" name="Instagram" stroke="#a855f7" strokeWidth={2} dot={{ fill: "#a855f7", r: 3 }} />
              <Line type="monotone" dataKey="youtube" name="YouTube" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Performing Posts */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Top Performing Posts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[hsl(217.2_32.6%_17.5%)]">
                  <th className="text-left pb-3 text-muted-foreground font-medium">Post</th>
                  <th className="text-left pb-3 text-muted-foreground font-medium">Platform</th>
                  <th className="text-right pb-3 text-muted-foreground font-medium">Impressions</th>
                  <th className="text-right pb-3 text-muted-foreground font-medium">Engagement</th>
                  <th className="text-right pb-3 text-muted-foreground font-medium">Likes</th>
                  <th className="text-right pb-3 text-muted-foreground font-medium">Comments</th>
                  <th className="text-right pb-3 text-muted-foreground font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(217.2_32.6%_17.5%)]">
                {topPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-secondary/30 transition-colors">
                    <td className="py-3 pr-4 max-w-xs">
                      <p className="truncate text-foreground">{post.caption}</p>
                      <p className="text-xs text-muted-foreground">{post.type}</p>
                    </td>
                    <td className="py-3">
                      <Badge variant={post.platform === "Instagram" ? "default" : "info"} className="text-xs">
                        {post.platform}
                      </Badge>
                    </td>
                    <td className="py-3 text-right">{post.impressions.toLocaleString()}</td>
                    <td className="py-3 text-right">
                      <span className="text-green-400">{post.engagement}%</span>
                    </td>
                    <td className="py-3 text-right">{post.likes.toLocaleString()}</td>
                    <td className="py-3 text-right">{post.comments}</td>
                    <td className="py-3 text-right text-muted-foreground">{post.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
