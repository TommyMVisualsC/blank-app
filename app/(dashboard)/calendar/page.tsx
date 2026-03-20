"use client";

import { useState } from "react";
import { mockCalendarPosts } from "@/lib/mock-data";
import { CalendarPost, Platform } from "@/types/index";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isSameMonth,
  addMonths,
  subMonths,
  getDay,
} from "date-fns";
import { ChevronLeft, ChevronRight, Clock, Tag } from "lucide-react";

const platformConfig: Record<Platform, { color: string; bg: string; label: string }> = {
  Instagram: { color: "text-purple-400", bg: "bg-purple-500", label: "IG" },
  YouTube: { color: "text-red-400", bg: "bg-red-500", label: "YT" },
  TikTok: { color: "text-white", bg: "bg-gray-900", label: "TT" },
  Twitter: { color: "text-blue-400", bg: "bg-blue-500", label: "TW" },
};

const platformFilters: { value: Platform | "All"; label: string }[] = [
  { value: "All", label: "All" },
  { value: "Instagram", label: "Instagram" },
  { value: "YouTube", label: "YouTube" },
  { value: "TikTok", label: "TikTok" },
  { value: "Twitter", label: "Twitter" },
];

function PostChip({ post }: { post: CalendarPost }) {
  const cfg = platformConfig[post.platform];
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className={`w-full text-left px-1.5 py-0.5 rounded text-xs text-white truncate ${cfg.bg} opacity-90 hover:opacity-100 transition-opacity`}
          title={post.title}
        >
          {post.title}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-64" align="start">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-sm">{post.title}</h4>
            <Badge variant="outline" className="text-xs">{post.platform}</Badge>
          </div>
          <div className="space-y-1.5 text-xs text-[var(--muted-foreground)]">
            <div className="flex items-center gap-2">
              <Clock size={12} />
              <span>{post.time} · {format(new Date(post.date), "MMMM d, yyyy")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Tag size={12} />
              <span>{post.type} · {post.status}</span>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 1)); // March 2026
  const [activeFilter, setActiveFilter] = useState<Platform | "All">("All");

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startDayOfWeek = getDay(monthStart); // 0 = Sunday

  const filteredPosts = mockCalendarPosts.filter(
    (p) => activeFilter === "All" || p.platform === activeFilter
  );

  const getPostsForDay = (day: Date): CalendarPost[] => {
    return filteredPosts.filter((p) => isSameDay(new Date(p.date), day));
  };

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Count posts for stat bar
  const monthPosts = mockCalendarPosts.filter((p) => {
    const d = new Date(p.date);
    return isSameMonth(d, currentDate);
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Content Calendar</h1>
        <p className="text-[var(--muted-foreground)] mt-1">Plan and visualize your content schedule</p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Month Navigation */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentDate(subMonths(currentDate, 1))}
          >
            <ChevronLeft size={16} />
          </Button>
          <h2 className="text-lg font-semibold w-40 text-center">
            {format(currentDate, "MMMM yyyy")}
          </h2>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentDate(addMonths(currentDate, 1))}
          >
            <ChevronRight size={16} />
          </Button>
        </div>

        {/* Platform Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          {platformFilters.map((f) => {
            const isActive = activeFilter === f.value;
            const cfg = f.value !== "All" ? platformConfig[f.value as Platform] : null;
            return (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                  isActive
                    ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                    : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--foreground)]"
                }`}
              >
                {cfg && <span className={`mr-1 ${cfg.color}`}>●</span>}
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-sm text-[var(--muted-foreground)]">
        <span className="font-medium text-[var(--foreground)]">{monthPosts.length} posts</span>
        <span>scheduled this month</span>
        <span>·</span>
        {Object.entries(
          monthPosts.reduce((acc, p) => {
            acc[p.platform] = (acc[p.platform] || 0) + 1;
            return acc;
          }, {} as Record<string, number>)
        ).map(([platform, count]) => {
          const cfg = platformConfig[platform as Platform];
          return (
            <span key={platform} className={`flex items-center gap-1 ${cfg.color}`}>
              <span>●</span> {platform}: {count}
            </span>
          );
        })}
      </div>

      {/* Calendar Grid */}
      <Card>
        <CardContent className="p-4">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 mb-2">
            {weekdays.map((day) => (
              <div key={day} className="py-2 text-center text-xs font-medium text-[var(--muted-foreground)]">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Cells */}
          <div className="grid grid-cols-7 gap-1">
            {/* Empty cells for days before month start */}
            {Array.from({ length: startDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[100px] p-1 rounded-lg" />
            ))}

            {/* Day cells */}
            {days.map((day) => {
              const dayPosts = getPostsForDay(day);
              const isToday = isSameDay(day, new Date(2026, 2, 20)); // Today is March 20 2026
              return (
                <div
                  key={day.toISOString()}
                  className={`min-h-[100px] p-1.5 rounded-lg border transition-colors ${
                    isToday
                      ? "border-[var(--primary)] bg-[var(--primary)]/5"
                      : "border-[var(--border)] hover:border-[var(--border)]/80 hover:bg-[var(--secondary)]/30"
                  }`}
                >
                  <div className={`text-xs font-medium mb-1.5 w-6 h-6 flex items-center justify-center rounded-full ${
                    isToday ? "bg-[var(--primary)] text-white" : "text-[var(--muted-foreground)]"
                  }`}>
                    {format(day, "d")}
                  </div>
                  <div className="space-y-0.5">
                    {dayPosts.slice(0, 3).map((post) => (
                      <PostChip key={post.id} post={post} />
                    ))}
                    {dayPosts.length > 3 && (
                      <p className="text-xs text-[var(--muted-foreground)] pl-1">
                        +{dayPosts.length - 3} more
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Platform Legend */}
      <div className="flex items-center gap-4 text-xs text-[var(--muted-foreground)]">
        <span className="font-medium">Legend:</span>
        {Object.entries(platformConfig).map(([platform, cfg]) => (
          <span key={platform} className="flex items-center gap-1.5">
            <span className={`inline-block w-3 h-3 rounded-sm ${cfg.bg}`} />
            {platform}
          </span>
        ))}
      </div>
    </div>
  );
}
