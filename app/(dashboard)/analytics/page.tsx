"use client";

import { useState } from "react";
import {
  mockKPIData,
  mockDailyEngagement,
  mockFollowerGrowth,
  mockTopPosts,
} from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
} from "recharts";
import {
  Eye,
  Heart,
  Users,
  Radio,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  RefreshCw,
  LayoutGrid,
} from "lucide-react";

function formatNumber(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}

const CustomTooltipBar = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-3 text-sm">
        <p className="font-medium mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.name} className="text-[var(--muted-foreground)]">
            {p.name}: <span className="text-[var(--foreground)] font-medium">{formatNumber(p.value)}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const CustomTooltipLine = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-lg p-3 text-sm">
        <p className="font-medium mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.name} className="text-[var(--muted-foreground)]">
            Followers: <span className="text-[var(--foreground)] font-medium">{formatNumber(p.value)}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  const [dateRange] = useState("Last 30 days");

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

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-[var(--muted-foreground)] mt-1">Track your performance across all platforms</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Connection Status */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <CheckCircle2 size={14} className="text-emerald-400" />
            <span className="text-xs text-emerald-400 font-medium">Connected to Metricool API</span>
          </div>
          {/* Date Range */}
          <Button variant="outline" size="sm" className="gap-2">
            <RefreshCw size={14} />
            {dateRange}
          </Button>
        </div>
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

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Weekly Engagement Bar Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Weekly Engagement</CardTitle>
            <p className="text-xs text-[var(--muted-foreground)]">Engagement and impressions by day</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={mockDailyEngagement} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltipBar />} cursor={{ fill: "var(--secondary)" }} />
                <Bar dataKey="engagement" name="Engagement" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                <Bar dataKey="impressions" name="Impressions" fill="#0ea5e9" radius={[4, 4, 0, 0]} opacity={0.6} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Follower Growth Line Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Follower Growth</CardTitle>
            <p className="text-xs text-[var(--muted-foreground)]">Total followers over time</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={mockFollowerGrowth} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="date" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} axisLine={false} tickLine={false} interval={2} />
                <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => formatNumber(v)} />
                <Tooltip content={<CustomTooltipLine />} />
                <Line
                  type="monotone"
                  dataKey="followers"
                  stroke="#7c3aed"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 4, fill: "#7c3aed" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Performing Posts */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Top Performing Posts</CardTitle>
            <div className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
              <LayoutGrid size={14} />
              Last 30 days
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th className="text-left py-2 px-3 text-xs font-medium text-[var(--muted-foreground)]">Post</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-[var(--muted-foreground)]">Platform</th>
                  <th className="text-right py-2 px-3 text-xs font-medium text-[var(--muted-foreground)]">Impressions</th>
                  <th className="text-right py-2 px-3 text-xs font-medium text-[var(--muted-foreground)]">Eng. Rate</th>
                </tr>
              </thead>
              <tbody>
                {mockTopPosts.map((post) => (
                  <tr key={post.id} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--secondary)]/30 transition-colors">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex-shrink-0"
                          style={{ backgroundColor: post.imageColor + "33", border: `1px solid ${post.imageColor}44` }}
                        />
                        <span className="text-sm truncate max-w-[200px]">{post.caption}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <Badge variant="outline" className="text-xs">{post.platform}</Badge>
                    </td>
                    <td className="py-3 px-3 text-right text-sm font-medium">{formatNumber(post.impressions)}</td>
                    <td className="py-3 px-3 text-right">
                      <span className={`text-sm font-medium ${post.engagement >= 7 ? "text-emerald-400" : post.engagement >= 5 ? "text-amber-400" : "text-[var(--foreground)]"}`}>
                        {post.engagement}%
                      </span>
                    </td>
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
