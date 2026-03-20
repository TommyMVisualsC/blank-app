"use client";

import { useState } from "react";
import { mockCompetitors, mockCompetitorPosts } from "@/lib/mock-data";
import { Competitor, Platform } from "@/types/index";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Plus,
  Users,
  BarChart2,
  Clock,
  Globe,
  RefreshCw,
} from "lucide-react";

function formatNumber(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}

type SortKey = "followers" | "engagementRate" | "postsPerWeek";

export default function CompetitorsPage() {
  const [competitors, setCompetitors] = useState<Competitor[]>(mockCompetitors);
  const [newHandle, setNewHandle] = useState("");
  const [newPlatform, setNewPlatform] = useState<Platform>("Instagram");
  const [selectedCompetitor, setSelectedCompetitor] = useState<Competitor>(mockCompetitors[0]);
  const [sortKey, setSortKey] = useState<SortKey>("followers");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const sortedCompetitors = [...competitors].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    return sortDir === "desc" ? bVal - aVal : aVal - bVal;
  });

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const handleAddCompetitor = () => {
    if (!newHandle.trim()) return;
    const newComp: Competitor = {
      id: Date.now().toString(),
      name: newHandle.replace("@", ""),
      handle: newHandle.startsWith("@") ? newHandle : `@${newHandle}`,
      platform: newPlatform,
      followers: Math.floor(Math.random() * 100000) + 10000,
      engagementRate: parseFloat((Math.random() * 5 + 1).toFixed(1)),
      postsPerWeek: Math.floor(Math.random() * 10) + 1,
      lastPostDate: "2026-03-19",
      trend: "neutral",
      trendValue: 0,
      avatarColor: "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0"),
    };
    setCompetitors((prev) => [...prev, newComp]);
    setNewHandle("");
  };

  const selectedPosts = mockCompetitorPosts.filter(
    (p) => p.competitorId === selectedCompetitor.id
  );

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <span className="opacity-30 ml-1">↕</span>;
    return <span className="ml-1">{sortDir === "desc" ? "↓" : "↑"}</span>;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Competitor Tracker</h1>
          <p className="text-[var(--muted-foreground)] mt-1">Monitor your competitors&apos; performance</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
          <Globe size={14} className="text-amber-400" />
          <span className="text-xs text-amber-400 font-medium">Fetching public data</span>
        </div>
      </div>

      {/* Add Competitor */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Add Competitor</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3 flex-wrap">
            <Input
              placeholder="@handle or channel name"
              value={newHandle}
              onChange={(e) => setNewHandle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddCompetitor()}
              className="max-w-xs"
            />
            <Select value={newPlatform} onValueChange={(v) => setNewPlatform(v as Platform)}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Instagram">Instagram</SelectItem>
                <SelectItem value="YouTube">YouTube</SelectItem>
                <SelectItem value="TikTok">TikTok</SelectItem>
                <SelectItem value="Twitter">Twitter</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleAddCompetitor} className="gap-2">
              <Plus size={16} />
              Add Competitor
            </Button>
            <Button variant="outline" className="gap-2 ml-auto">
              <RefreshCw size={14} />
              Refresh Data
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Competitor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {competitors.map((comp) => (
          <Card
            key={comp.id}
            className={`cursor-pointer transition-all hover:border-[var(--primary)]/40 ${
              selectedCompetitor.id === comp.id ? "border-[var(--primary)]" : ""
            }`}
            onClick={() => setSelectedCompetitor(comp)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-bold flex-shrink-0"
                  style={{ backgroundColor: comp.avatarColor }}
                >
                  {comp.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{comp.name}</p>
                  <p className="text-xs text-[var(--muted-foreground)] truncate">{comp.handle}</p>
                  <Badge variant="outline" className="text-xs mt-1">{comp.platform}</Badge>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-[var(--secondary)] rounded-lg p-2">
                  <p className="text-sm font-bold">{formatNumber(comp.followers)}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">Followers</p>
                </div>
                <div className="bg-[var(--secondary)] rounded-lg p-2">
                  <p className="text-sm font-bold">{comp.engagementRate}%</p>
                  <p className="text-xs text-[var(--muted-foreground)]">Eng. Rate</p>
                </div>
                <div className="bg-[var(--secondary)] rounded-lg p-2">
                  <p className="text-sm font-bold">{comp.postsPerWeek}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">Posts/wk</p>
                </div>
              </div>
              <div className={`flex items-center justify-end gap-1 mt-3 text-xs font-medium ${
                comp.trend === "up" ? "text-emerald-400" : comp.trend === "down" ? "text-red-400" : "text-[var(--muted-foreground)]"
              }`}>
                {comp.trend === "up" ? <TrendingUp size={12} /> : comp.trend === "down" ? <TrendingDown size={12} /> : <Minus size={12} />}
                {comp.trend === "up" ? "+" : ""}{comp.trendValue}% this month
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Sortable Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Competitor Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border)]">
                  <th className="text-left py-2 px-3 text-xs font-medium text-[var(--muted-foreground)]">Competitor</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-[var(--muted-foreground)]">Platform</th>
                  <th
                    className="text-right py-2 px-3 text-xs font-medium text-[var(--muted-foreground)] cursor-pointer hover:text-[var(--foreground)]"
                    onClick={() => handleSort("followers")}
                  >
                    <span className="flex items-center justify-end">
                      <Users size={12} className="mr-1" />
                      Followers <SortIcon col="followers" />
                    </span>
                  </th>
                  <th
                    className="text-right py-2 px-3 text-xs font-medium text-[var(--muted-foreground)] cursor-pointer hover:text-[var(--foreground)]"
                    onClick={() => handleSort("engagementRate")}
                  >
                    <span className="flex items-center justify-end">
                      <BarChart2 size={12} className="mr-1" />
                      Eng. Rate <SortIcon col="engagementRate" />
                    </span>
                  </th>
                  <th
                    className="text-right py-2 px-3 text-xs font-medium text-[var(--muted-foreground)] cursor-pointer hover:text-[var(--foreground)]"
                    onClick={() => handleSort("postsPerWeek")}
                  >
                    <span className="flex items-center justify-end">
                      Posts/Wk <SortIcon col="postsPerWeek" />
                    </span>
                  </th>
                  <th className="text-right py-2 px-3 text-xs font-medium text-[var(--muted-foreground)]">
                    <span className="flex items-center justify-end">
                      <Clock size={12} className="mr-1" />
                      Last Post
                    </span>
                  </th>
                  <th className="text-right py-2 px-3 text-xs font-medium text-[var(--muted-foreground)]">Trend</th>
                </tr>
              </thead>
              <tbody>
                {sortedCompetitors.map((comp) => (
                  <tr
                    key={comp.id}
                    className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--secondary)]/30 transition-colors cursor-pointer"
                    onClick={() => setSelectedCompetitor(comp)}
                  >
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                          style={{ backgroundColor: comp.avatarColor }}
                        >
                          {comp.name[0]}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{comp.name}</p>
                          <p className="text-xs text-[var(--muted-foreground)]">{comp.handle}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <Badge variant="outline" className="text-xs">{comp.platform}</Badge>
                    </td>
                    <td className="py-3 px-3 text-right text-sm font-medium">{formatNumber(comp.followers)}</td>
                    <td className="py-3 px-3 text-right">
                      <span className={`text-sm font-medium ${comp.engagementRate >= 5 ? "text-emerald-400" : "text-[var(--foreground)]"}`}>
                        {comp.engagementRate}%
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right text-sm">{comp.postsPerWeek}</td>
                    <td className="py-3 px-3 text-right text-xs text-[var(--muted-foreground)]">
                      {new Date(comp.lastPostDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <span className={`flex items-center justify-end gap-1 text-xs font-medium ${
                        comp.trend === "up" ? "text-emerald-400" : comp.trend === "down" ? "text-red-400" : "text-[var(--muted-foreground)]"
                      }`}>
                        {comp.trend === "up" ? <TrendingUp size={12} /> : comp.trend === "down" ? <TrendingDown size={12} /> : <Minus size={12} />}
                        {comp.trend === "up" ? "+" : ""}{comp.trendValue}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Selected Competitor Recent Posts */}
      <div>
        <h2 className="text-base font-semibold mb-3">
          Recent Posts from <span className="text-[var(--primary)]">{selectedCompetitor.name}</span>
        </h2>
        {selectedPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {selectedPosts.map((post) => (
              <Card key={post.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-xs">{post.type}</Badge>
                    <span className="text-xs text-[var(--muted-foreground)]">
                      {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--foreground)] line-clamp-3 mb-3">{post.caption}</p>
                  <div className="flex items-center gap-3 text-xs text-[var(--muted-foreground)]">
                    <span>❤️ {formatNumber(post.likes)}</span>
                    <span>💬 {formatNumber(post.comments)}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-8 text-center text-[var(--muted-foreground)]">
              No recent posts available for this competitor.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
