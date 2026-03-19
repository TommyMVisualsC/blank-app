"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Users,
  Plus,
  TrendingUp,
  TrendingDown,
  Instagram,
  Youtube,
  Twitter,
  ChevronUp,
  ChevronDown,
  ArrowUpDown,
  ExternalLink,
} from "lucide-react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

type SortField = "name" | "followers" | "engagementRate" | "postFrequency" | "growth";
type SortDir = "asc" | "desc";

interface CompetitorAccount {
  platform: "Instagram" | "YouTube" | "Twitter";
  handle: string;
  followers: number;
  avgLikes: number;
  avgComments: number;
}

interface Competitor {
  id: string;
  name: string;
  accounts: CompetitorAccount[];
  recentPosts: number;
  postFrequency: number; // posts per week
  engagementRate: number;
  followerGrowth: number; // percentage
  growthData: Array<{ week: string; followers: number }>;
  topContent: string;
  lastActive: string;
}

const mockCompetitors: Competitor[] = [
  {
    id: "1",
    name: "CreativeStudio Co",
    accounts: [
      { platform: "Instagram", handle: "@creativestudio", followers: 124000, avgLikes: 3200, avgComments: 145 },
      { platform: "YouTube", handle: "CreativeStudio", followers: 45000, avgLikes: 890, avgComments: 67 },
    ],
    recentPosts: 28,
    postFrequency: 4.2,
    engagementRate: 6.8,
    followerGrowth: 3.4,
    growthData: [
      { week: "W1", followers: 115000 }, { week: "W2", followers: 117500 },
      { week: "W3", followers: 119200 }, { week: "W4", followers: 121800 },
      { week: "W5", followers: 123100 }, { week: "W6", followers: 124000 },
    ],
    topContent: "Tutorial carousels",
    lastActive: "2 hours ago",
  },
  {
    id: "2",
    name: "DigitalNomad Pro",
    accounts: [
      { platform: "Instagram", handle: "@digitalnomadpro", followers: 89500, avgLikes: 1890, avgComments: 98 },
      { platform: "Twitter", handle: "@dnpro", followers: 32000, avgLikes: 340, avgComments: 45 },
    ],
    recentPosts: 18,
    postFrequency: 2.8,
    engagementRate: 4.2,
    followerGrowth: 1.8,
    growthData: [
      { week: "W1", followers: 84000 }, { week: "W2", followers: 85200 },
      { week: "W3", followers: 86500 }, { week: "W4", followers: 87900 },
      { week: "W5", followers: 88800 }, { week: "W6", followers: 89500 },
    ],
    topContent: "Travel vlogs",
    lastActive: "1 day ago",
  },
  {
    id: "3",
    name: "TechReviewHub",
    accounts: [
      { platform: "YouTube", handle: "TechReviewHub", followers: 234000, avgLikes: 8900, avgComments: 423 },
      { platform: "Instagram", handle: "@techreviewhub", followers: 67000, avgLikes: 2100, avgComments: 87 },
      { platform: "Twitter", handle: "@techreviewhub", followers: 54000, avgLikes: 890, avgComments: 134 },
    ],
    recentPosts: 22,
    postFrequency: 3.5,
    engagementRate: 8.1,
    followerGrowth: 5.9,
    growthData: [
      { week: "W1", followers: 210000 }, { week: "W2", followers: 216000 },
      { week: "W3", followers: 220500 }, { week: "W4", followers: 226000 },
      { week: "W5", followers: 230000 }, { week: "W6", followers: 234000 },
    ],
    topContent: "Product reviews",
    lastActive: "3 hours ago",
  },
  {
    id: "4",
    name: "StyleInfluencer",
    accounts: [
      { platform: "Instagram", handle: "@styleinfluencer", followers: 312000, avgLikes: 9800, avgComments: 534 },
      { platform: "YouTube", handle: "StyleInfluencer", followers: 89000, avgLikes: 4200, avgComments: 198 },
    ],
    recentPosts: 35,
    postFrequency: 5.8,
    engagementRate: 7.3,
    followerGrowth: 2.1,
    growthData: [
      { week: "W1", followers: 300000 }, { week: "W2", followers: 303000 },
      { week: "W3", followers: 306000 }, { week: "W4", followers: 308500 },
      { week: "W5", followers: 310000 }, { week: "W6", followers: 312000 },
    ],
    topContent: "Outfit lookbooks",
    lastActive: "5 hours ago",
  },
  {
    id: "5",
    name: "FoodieCreator",
    accounts: [
      { platform: "Instagram", handle: "@foodiecreator", followers: 78000, avgLikes: 2800, avgComments: 167 },
      { platform: "Twitter", handle: "@foodiecreator", followers: 21000, avgLikes: 420, avgComments: 56 },
    ],
    recentPosts: 40,
    postFrequency: 6.2,
    engagementRate: 9.4,
    followerGrowth: -0.8,
    growthData: [
      { week: "W1", followers: 81000 }, { week: "W2", followers: 80500 },
      { week: "W3", followers: 79800 }, { week: "W4", followers: 79200 },
      { week: "W5", followers: 78600 }, { week: "W6", followers: 78000 },
    ],
    topContent: "Recipe reels",
    lastActive: "30 minutes ago",
  },
];

const platformIcons: Record<string, React.ElementType> = {
  Instagram,
  YouTube: Youtube,
  Twitter,
};

const platformColors: Record<string, string> = {
  Instagram: "text-pink-400",
  YouTube: "text-red-400",
  Twitter: "text-sky-400",
};

function MiniChart({ data }: { data: Array<{ week: string; followers: number }> }) {
  return (
    <ResponsiveContainer width={80} height={32}>
      <LineChart data={data}>
        <Line
          type="monotone"
          dataKey="followers"
          stroke="hsl(263.4 70% 60%)"
          strokeWidth={1.5}
          dot={false}
        />
        <Tooltip
          content={({ active, payload }) =>
            active && payload?.length ? (
              <div className="bg-[hsl(222.2_84%_5%)] border border-[hsl(217.2_32.6%_17.5%)] rounded px-2 py-1 text-xs">
                {(payload[0].value as number).toLocaleString()}
              </div>
            ) : null
          }
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

function SortButton({
  field,
  currentField,
  currentDir,
  onClick,
  children,
}: {
  field: SortField;
  currentField: SortField;
  currentDir: SortDir;
  onClick: (f: SortField) => void;
  children: React.ReactNode;
}) {
  return (
    <button
      className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors group"
      onClick={() => onClick(field)}
    >
      {children}
      {currentField === field ? (
        currentDir === "asc" ? (
          <ChevronUp className="h-3 w-3" />
        ) : (
          <ChevronDown className="h-3 w-3" />
        )
      ) : (
        <ArrowUpDown className="h-3 w-3 opacity-0 group-hover:opacity-50" />
      )}
    </button>
  );
}

function getTotalFollowers(competitor: Competitor) {
  return competitor.accounts.reduce((sum, acc) => sum + acc.followers, 0);
}

export default function CompetitorsPage() {
  const [competitors, setCompetitors] = useState<Competitor[]>(mockCompetitors);
  const [sortField, setSortField] = useState<SortField>("followers");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newHandle, setNewHandle] = useState("");
  const [selectedComp, setSelectedComp] = useState<Competitor | null>(null);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  const sortedCompetitors = [...competitors].sort((a, b) => {
    let aVal: number, bVal: number;
    switch (sortField) {
      case "followers": aVal = getTotalFollowers(a); bVal = getTotalFollowers(b); break;
      case "engagementRate": aVal = a.engagementRate; bVal = b.engagementRate; break;
      case "postFrequency": aVal = a.postFrequency; bVal = b.postFrequency; break;
      case "growth": aVal = a.followerGrowth; bVal = b.followerGrowth; break;
      default: return sortDir === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    }
    return sortDir === "asc" ? aVal - bVal : bVal - aVal;
  });

  const handleAddCompetitor = (e: React.FormEvent) => {
    e.preventDefault();
    const newComp: Competitor = {
      id: String(Date.now()),
      name: newName,
      accounts: [{ platform: "Instagram", handle: newHandle, followers: 0, avgLikes: 0, avgComments: 0 }],
      recentPosts: 0,
      postFrequency: 0,
      engagementRate: 0,
      followerGrowth: 0,
      growthData: [],
      topContent: "—",
      lastActive: "Just added",
    };
    setCompetitors([...competitors, newComp]);
    setAddOpen(false);
    setNewName("");
    setNewHandle("");
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Users className="h-8 w-8 text-orange-400" />
            Competitor Tracker
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor competitor activity across social platforms
          </p>
        </div>
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Competitor
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Competitor</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddCompetitor} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="comp-name">Competitor Name</Label>
                <Input
                  id="comp-name"
                  placeholder="e.g. Brand XYZ"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="comp-handle">Primary Handle / Channel</Label>
                <Input
                  id="comp-handle"
                  placeholder="e.g. @brandxyz"
                  value={newHandle}
                  onChange={(e) => setNewHandle(e.target.value)}
                  required
                />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
                <Button type="submit">Add</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{competitors.length}</p>
            <p className="text-sm text-muted-foreground">Tracked competitors</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold">
              {Math.max(...competitors.map((c) => c.engagementRate)).toFixed(1)}%
            </p>
            <p className="text-sm text-muted-foreground">Highest engagement</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold">
              {(competitors.reduce((s, c) => s + c.postFrequency, 0) / competitors.length).toFixed(1)}
            </p>
            <p className="text-sm text-muted-foreground">Avg posts/week</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold">
              {(Math.max(...competitors.map((c) => getTotalFollowers(c))) / 1000).toFixed(0)}K
            </p>
            <p className="text-sm text-muted-foreground">Largest competitor</p>
          </CardContent>
        </Card>
      </div>

      {/* Competitors Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Competitor Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[hsl(217.2_32.6%_17.5%)]">
                  <th className="text-left pb-3 pr-4">
                    <SortButton field="name" currentField={sortField} currentDir={sortDir} onClick={handleSort}>
                      Competitor
                    </SortButton>
                  </th>
                  <th className="text-left pb-3 pr-4 text-muted-foreground font-medium">Platforms</th>
                  <th className="text-right pb-3 pr-4">
                    <SortButton field="followers" currentField={sortField} currentDir={sortDir} onClick={handleSort}>
                      Followers
                    </SortButton>
                  </th>
                  <th className="text-right pb-3 pr-4">
                    <SortButton field="engagementRate" currentField={sortField} currentDir={sortDir} onClick={handleSort}>
                      Engagement
                    </SortButton>
                  </th>
                  <th className="text-right pb-3 pr-4">
                    <SortButton field="postFrequency" currentField={sortField} currentDir={sortDir} onClick={handleSort}>
                      Posts/wk
                    </SortButton>
                  </th>
                  <th className="text-right pb-3 pr-4">
                    <SortButton field="growth" currentField={sortField} currentDir={sortDir} onClick={handleSort}>
                      Growth
                    </SortButton>
                  </th>
                  <th className="text-right pb-3 text-muted-foreground font-medium">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[hsl(217.2_32.6%_17.5%)]">
                {sortedCompetitors.map((comp) => (
                  <tr
                    key={comp.id}
                    className="hover:bg-secondary/30 transition-colors cursor-pointer"
                    onClick={() => setSelectedComp(selectedComp?.id === comp.id ? null : comp)}
                  >
                    <td className="py-3 pr-4">
                      <p className="font-medium text-foreground">{comp.name}</p>
                      <p className="text-xs text-muted-foreground">{comp.topContent}</p>
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex gap-1.5">
                        {comp.accounts.map((acc) => {
                          const Icon = platformIcons[acc.platform];
                          return (
                            <Icon
                              key={acc.platform}
                              className={`h-4 w-4 ${platformColors[acc.platform]}`}
                              title={acc.handle}
                            />
                          );
                        })}
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-right">
                      {(getTotalFollowers(comp) / 1000).toFixed(1)}K
                    </td>
                    <td className="py-3 pr-4 text-right">
                      <span className={comp.engagementRate >= 6 ? "text-green-400" : comp.engagementRate >= 4 ? "text-yellow-400" : "text-muted-foreground"}>
                        {comp.engagementRate}%
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-right">{comp.postFrequency}</td>
                    <td className="py-3 pr-4 text-right">
                      <span className={`flex items-center justify-end gap-1 ${comp.followerGrowth >= 0 ? "text-green-400" : "text-red-400"}`}>
                        {comp.followerGrowth >= 0 ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {Math.abs(comp.followerGrowth)}%
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      {comp.growthData.length > 0 && (
                        <div className="flex justify-end">
                          <MiniChart data={comp.growthData} />
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Competitor Detail Panel */}
      {selectedComp && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">{selectedComp.name} — Account Details</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setSelectedComp(null)}>
                Close
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {selectedComp.accounts.map((acc) => {
                const Icon = platformIcons[acc.platform];
                return (
                  <div key={acc.platform} className="p-4 rounded-lg bg-secondary">
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className={`h-5 w-5 ${platformColors[acc.platform]}`} />
                      <span className="font-medium">{acc.platform}</span>
                      <span className="text-xs text-muted-foreground">{acc.handle}</span>
                      <ExternalLink className="h-3 w-3 text-muted-foreground ml-auto" />
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div>
                        <p className="text-lg font-bold">{(acc.followers / 1000).toFixed(1)}K</p>
                        <p className="text-xs text-muted-foreground">Followers</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold">{acc.avgLikes.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Avg likes</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold">{acc.avgComments}</p>
                        <p className="text-xs text-muted-foreground">Avg comments</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
              <span>Last active: <span className="text-foreground">{selectedComp.lastActive}</span></span>
              <span>Recent posts: <span className="text-foreground">{selectedComp.recentPosts}</span></span>
              <span>Top content: <Badge variant="secondary">{selectedComp.topContent}</Badge></span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
