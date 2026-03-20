"use client";

import { useState } from "react";
import { mockNewsArticles } from "@/lib/mock-data";
import { NewsCategory } from "@/types/index";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, RefreshCw, ExternalLink, Clock, Rss, CheckCircle2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const categories: (NewsCategory | "All")[] = ["All", "Tools", "Research", "Business", "Industry"];

const categoryVariant: Record<NewsCategory, "info" | "purple" | "success" | "warning"> = {
  Tools: "info",
  Research: "purple",
  Business: "success",
  Industry: "warning",
};

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<NewsCategory | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const filteredArticles = mockNewsArticles.filter((a) => {
    const matchesCategory = activeCategory === "All" || a.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      a.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">News Consolidator</h1>
          <p className="text-[var(--muted-foreground)] mt-1">Stay up to date with the latest industry news</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <CheckCircle2 size={14} className="text-emerald-400" />
            <Rss size={14} className="text-emerald-400" />
            <span className="text-xs text-emerald-400 font-medium">Connected to RSS feeds</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            className="gap-2"
          >
            <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />
            Refresh Feed
          </Button>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
          <Input
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                activeCategory === cat
                  ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                  : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--foreground)]"
              }`}
            >
              {cat}
              <span className="ml-1 opacity-60">
                ({cat === "All" ? mockNewsArticles.length : mockNewsArticles.filter((a) => a.category === cat).length})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
        <span className="font-medium text-[var(--foreground)]">{filteredArticles.length}</span>
        <span>articles</span>
        {searchQuery && (
          <span>
            matching &ldquo;<span className="text-[var(--foreground)]">{searchQuery}</span>&rdquo;
          </span>
        )}
        {activeCategory !== "All" && (
          <span>in {activeCategory}</span>
        )}
      </div>

      {/* Article Feed */}
      <div className="space-y-4">
        {filteredArticles.map((article) => (
          <Card key={article.id} className="hover:border-[var(--primary)]/30 transition-colors">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                {/* Source Icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-1"
                  style={{ backgroundColor: article.sourceColor }}
                >
                  {article.source[0]}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold leading-snug mb-1.5">
                        {article.headline}
                      </h3>
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="text-sm font-medium" style={{ color: article.sourceColor }}>
                          {article.source}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
                          <Clock size={11} />
                          {formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}
                        </span>
                        <Badge variant={categoryVariant[article.category]} className="text-xs">
                          {article.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-[var(--muted-foreground)] leading-relaxed line-clamp-3">
                        {article.summary}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <a
                      href={article.url}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--primary)] hover:underline"
                    >
                      Read More <ExternalLink size={11} />
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredArticles.length === 0 && (
          <div className="text-center py-16 text-[var(--muted-foreground)]">
            <Search size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-medium">No articles found</p>
            <p className="text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
