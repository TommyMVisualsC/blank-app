import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Instagram,
  BarChart3,
  Calendar,
  Users,
  Newspaper,
  TrendingUp,
  Eye,
  Heart,
} from "lucide-react";
import Link from "next/link";

const sections = [
  {
    href: "/instagram",
    label: "Instagram Manager",
    icon: Instagram,
    description: "Manage posts, drafts, and scheduled content",
    color: "from-pink-500 to-purple-600",
    stats: "12 scheduled",
  },
  {
    href: "/analytics",
    label: "Analytics",
    icon: BarChart3,
    description: "Track performance metrics and engagement",
    color: "from-blue-500 to-cyan-600",
    stats: "↑ 8.3% this week",
  },
  {
    href: "/calendar",
    label: "Content Calendar",
    icon: Calendar,
    description: "Plan and visualize your content schedule",
    color: "from-green-500 to-teal-600",
    stats: "24 posts this month",
  },
  {
    href: "/competitors",
    label: "Competitor Tracker",
    icon: Users,
    description: "Monitor competitor activity and trends",
    color: "from-orange-500 to-red-600",
    stats: "5 competitors tracked",
  },
  {
    href: "/news",
    label: "News Consolidator",
    icon: Newspaper,
    description: "Aggregate niche news from RSS feeds",
    color: "from-yellow-500 to-orange-600",
    stats: "38 new articles today",
  },
];

const quickStats = [
  { label: "Total Impressions", value: "248.5K", icon: Eye, change: "+12%" },
  { label: "Engagement Rate", value: "4.7%", icon: Heart, change: "+0.3%" },
  { label: "Follower Growth", value: "+1,204", icon: TrendingUp, change: "+5.2%" },
];

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back. Here&apos;s your content overview.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {quickStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="p-2 rounded-lg bg-purple-900/30">
                  <Icon className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
                <span className="ml-auto text-xs text-green-400 font-medium">
                  {stat.change}
                </span>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <Link key={section.href} href={section.href}>
              <Card className="hover:border-purple-700/50 transition-colors cursor-pointer group">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2.5 rounded-xl bg-gradient-to-br ${section.color} bg-opacity-20`}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <CardTitle className="text-base group-hover:text-purple-300 transition-colors">
                      {section.label}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {section.description}
                  </p>
                  <p className="text-xs text-purple-400 mt-3 font-medium">
                    {section.stats}
                  </p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
