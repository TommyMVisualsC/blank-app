"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Youtube,
  Twitter,
  Facebook,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Platform = "Instagram" | "YouTube" | "Twitter" | "Facebook";

interface CalendarPost {
  id: string;
  title: string;
  platform: Platform;
  type: string;
  date: string;
  status: "scheduled" | "published";
  time: string;
}

const platformConfig: Record<
  Platform,
  { color: string; bgColor: string; icon: React.ElementType }
> = {
  Instagram: {
    color: "text-pink-300",
    bgColor: "bg-pink-900/50",
    icon: Instagram,
  },
  YouTube: {
    color: "text-red-300",
    bgColor: "bg-red-900/50",
    icon: Youtube,
  },
  Twitter: {
    color: "text-sky-300",
    bgColor: "bg-sky-900/50",
    icon: Twitter,
  },
  Facebook: {
    color: "text-blue-300",
    bgColor: "bg-blue-900/50",
    icon: Facebook,
  },
};

const mockCalendarPosts: CalendarPost[] = [
  { id: "1", title: "Product launch reel", platform: "Instagram", type: "Reel", date: "2026-03-03", status: "published", time: "10:00" },
  { id: "2", title: "Tutorial video", platform: "YouTube", type: "Video", date: "2026-03-05", status: "published", time: "15:00" },
  { id: "3", title: "Behind the scenes", platform: "Instagram", type: "Story", date: "2026-03-05", status: "published", time: "12:00" },
  { id: "4", title: "Community Q&A", platform: "Twitter", type: "Thread", date: "2026-03-07", status: "published", time: "11:00" },
  { id: "5", title: "Weekend motivation", platform: "Facebook", type: "Post", date: "2026-03-08", status: "published", time: "09:00" },
  { id: "6", title: "Product review collab", platform: "YouTube", type: "Video", date: "2026-03-10", status: "published", time: "14:00" },
  { id: "7", title: "New collection reveal", platform: "Instagram", type: "Carousel", date: "2026-03-12", status: "published", time: "10:30" },
  { id: "8", title: "Tips & tricks thread", platform: "Twitter", type: "Thread", date: "2026-03-14", status: "published", time: "13:00" },
  { id: "9", title: "Community spotlight", platform: "Instagram", type: "Photo", date: "2026-03-14", status: "published", time: "16:00" },
  { id: "10", title: "Monthly recap", platform: "YouTube", type: "Short", date: "2026-03-15", status: "published", time: "11:00" },
  { id: "11", title: "FB Live session", platform: "Facebook", type: "Live", date: "2026-03-16", status: "published", time: "18:00" },
  { id: "12", title: "Exciting announcement!", platform: "Instagram", type: "Reel", date: "2026-03-20", status: "scheduled", time: "10:00" },
  { id: "13", title: "How-to tutorial", platform: "YouTube", type: "Video", date: "2026-03-22", status: "scheduled", time: "14:00" },
  { id: "14", title: "Weekly roundup", platform: "Twitter", type: "Thread", date: "2026-03-22", status: "scheduled", time: "11:00" },
  { id: "15", title: "Behind the scenes day 2", platform: "Instagram", type: "Story", date: "2026-03-24", status: "scheduled", time: "12:00" },
  { id: "16", title: "April preview", platform: "Facebook", type: "Post", date: "2026-03-26", status: "scheduled", time: "09:00" },
  { id: "17", title: "Guest collaboration", platform: "YouTube", type: "Video", date: "2026-03-29", status: "scheduled", time: "15:00" },
  { id: "18", title: "March farewell reel", platform: "Instagram", type: "Reel", date: "2026-03-31", status: "scheduled", time: "20:00" },
];

const platforms: Platform[] = ["Instagram", "YouTube", "Twitter", "Facebook"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function CalendarPage() {
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(2); // March = 2 (0-indexed)
  const [activePlatforms, setActivePlatforms] = useState<Set<Platform>>(
    new Set(platforms)
  );

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const monthName = new Date(currentYear, currentMonth, 1).toLocaleString(
    "default",
    { month: "long" }
  );

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const togglePlatform = (platform: Platform) => {
    setActivePlatforms((prev) => {
      const next = new Set(prev);
      if (next.has(platform)) {
        if (next.size > 1) next.delete(platform);
      } else {
        next.add(platform);
      }
      return next;
    });
  };

  const getPostsForDay = (day: number): CalendarPost[] => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return mockCalendarPosts.filter(
      (p) => p.date === dateStr && activePlatforms.has(p.platform)
    );
  };

  const isToday = (day: number) =>
    day === today.getDate() &&
    currentMonth === today.getMonth() &&
    currentYear === today.getFullYear();

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Calendar className="h-8 w-8 text-green-400" />
            Content Calendar
          </h1>
          <p className="text-muted-foreground mt-1">
            Plan and visualize your content schedule
          </p>
        </div>
      </div>

      {/* Platform Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted-foreground">Filter by platform:</span>
        {platforms.map((platform) => {
          const cfg = platformConfig[platform];
          const Icon = cfg.icon;
          const isActive = activePlatforms.has(platform);
          return (
            <button
              key={platform}
              onClick={() => togglePlatform(platform)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all",
                isActive
                  ? `${cfg.bgColor} ${cfg.color} border-current`
                  : "border-[hsl(217.2_32.6%_17.5%)] text-muted-foreground hover:border-foreground/30"
              )}
            >
              <Icon className="h-3 w-3" />
              {platform}
            </button>
          );
        })}
      </div>

      {/* Calendar Navigation */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" size="icon" onClick={prevMonth}>
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <h2 className="text-xl font-semibold">
              {monthName} {currentYear}
            </h2>
            <Button variant="ghost" size="icon" onClick={nextMonth}>
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 mb-2">
            {weekdays.map((day) => (
              <div
                key={day}
                className="text-center text-xs font-medium text-muted-foreground py-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells for days before month start */}
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[90px] rounded-lg" />
            ))}

            {/* Days */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const posts = getPostsForDay(day);
              const dayIsToday = isToday(day);
              const isPast =
                new Date(currentYear, currentMonth, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());

              return (
                <div
                  key={day}
                  className={cn(
                    "min-h-[90px] rounded-lg p-1.5 border transition-colors",
                    dayIsToday
                      ? "border-purple-500 bg-purple-900/10"
                      : isPast
                      ? "border-[hsl(217.2_32.6%_12%)] bg-[hsl(222.2_84%_3%)]"
                      : "border-[hsl(217.2_32.6%_17.5%)] hover:border-[hsl(217.2_32.6%_25%)]"
                  )}
                >
                  <span
                    className={cn(
                      "text-xs font-medium block mb-1 w-6 h-6 flex items-center justify-center rounded-full",
                      dayIsToday
                        ? "bg-purple-500 text-white"
                        : isPast
                        ? "text-muted-foreground/50"
                        : "text-muted-foreground"
                    )}
                  >
                    {day}
                  </span>
                  <div className="space-y-0.5">
                    {posts.slice(0, 3).map((post) => {
                      const cfg = platformConfig[post.platform];
                      const Icon = cfg.icon;
                      return (
                        <div
                          key={post.id}
                          className={cn(
                            "flex items-center gap-1 px-1.5 py-0.5 rounded text-xs truncate",
                            cfg.bgColor,
                            cfg.color
                          )}
                          title={`${post.time} - ${post.title} (${post.platform})`}
                        >
                          <Icon className="h-2.5 w-2.5 shrink-0" />
                          <span className="truncate">{post.title}</span>
                        </div>
                      );
                    })}
                    {posts.length > 3 && (
                      <div className="text-xs text-muted-foreground px-1">
                        +{posts.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <div className="flex flex-wrap gap-4">
        {platforms.map((platform) => {
          const cfg = platformConfig[platform];
          const Icon = cfg.icon;
          return (
            <div key={platform} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <div className={cn("flex items-center justify-center w-5 h-5 rounded", cfg.bgColor)}>
                <Icon className={cn("h-3 w-3", cfg.color)} />
              </div>
              {platform}
            </div>
          );
        })}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <div className="w-5 h-5 rounded bg-purple-500 flex items-center justify-center">
            <span className="text-white text-xs font-bold">T</span>
          </div>
          Today
        </div>
      </div>
    </div>
  );
}
