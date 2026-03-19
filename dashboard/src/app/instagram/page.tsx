"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Plus,
  Image,
  Video,
  FileText,
  Calendar,
  Clock,
  MoreHorizontal,
  Instagram,
  Layers,
} from "lucide-react";

type PostStatus = "scheduled" | "draft" | "published" | "backlog";
type PostType = "photo" | "video" | "reel" | "carousel" | "story";

interface Post {
  id: string;
  caption: string;
  type: PostType;
  status: PostStatus;
  scheduledDate?: string;
  thumbnail?: string;
  likes?: number;
  comments?: number;
  hashtags: string[];
}

const mockPosts: Post[] = [
  {
    id: "1",
    caption: "Exciting new product launch! Stay tuned for more updates 🚀",
    type: "photo",
    status: "scheduled",
    scheduledDate: "2026-03-20T10:00",
    hashtags: ["#launch", "#product", "#exciting"],
  },
  {
    id: "2",
    caption: "Behind the scenes look at our creative process ✨",
    type: "reel",
    status: "scheduled",
    scheduledDate: "2026-03-22T14:00",
    hashtags: ["#behindthescenes", "#creative"],
  },
  {
    id: "3",
    caption: "Draft post about upcoming collaboration...",
    type: "carousel",
    status: "draft",
    hashtags: ["#collaboration"],
  },
  {
    id: "4",
    caption: "Ideas for Q2 campaign - need to flesh out",
    type: "photo",
    status: "backlog",
    hashtags: [],
  },
  {
    id: "5",
    caption: "Our latest tutorial on content creation 📚 Check the link in bio!",
    type: "video",
    status: "published",
    scheduledDate: "2026-03-15T09:00",
    likes: 1243,
    comments: 87,
    hashtags: ["#tutorial", "#contentcreation"],
  },
  {
    id: "6",
    caption: "Community spotlight: Meet @user123! An amazing creator.",
    type: "photo",
    status: "published",
    scheduledDate: "2026-03-12T11:00",
    likes: 892,
    comments: 56,
    hashtags: ["#community", "#spotlight"],
  },
  {
    id: "7",
    caption: "Weekend vibes and inspiration 🌟",
    type: "story",
    status: "backlog",
    hashtags: ["#weekend", "#inspiration"],
  },
  {
    id: "8",
    caption: "New collection reveal - swipe to see all looks",
    type: "carousel",
    status: "draft",
    hashtags: ["#newcollection", "#fashion"],
  },
];

const statusConfig: Record<PostStatus, { label: string; color: string; badgeVariant: "default" | "secondary" | "success" | "warning" | "info" }> = {
  scheduled: { label: "Scheduled", color: "text-blue-400", badgeVariant: "info" },
  draft: { label: "Draft", color: "text-yellow-400", badgeVariant: "warning" },
  published: { label: "Published", color: "text-green-400", badgeVariant: "success" },
  backlog: { label: "Backlog", color: "text-muted-foreground", badgeVariant: "secondary" },
};

const typeIcons: Record<PostType, React.ElementType> = {
  photo: Image,
  video: Video,
  reel: Instagram,
  carousel: Layers,
  story: FileText,
};

function PostCard({ post }: { post: Post }) {
  const TypeIcon = typeIcons[post.type];
  const statusCfg = statusConfig[post.status];

  return (
    <Card className="group hover:border-purple-700/50 transition-colors">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
            <TypeIcon className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant={statusCfg.badgeVariant}>{statusCfg.label}</Badge>
              <span className="text-xs text-muted-foreground capitalize">{post.type}</span>
            </div>
            <p className="text-sm text-foreground line-clamp-2 mb-2">
              {post.caption}
            </p>
            {post.hashtags.length > 0 && (
              <p className="text-xs text-purple-400 truncate">
                {post.hashtags.join(" ")}
              </p>
            )}
            {post.scheduledDate && (
              <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>
                  {new Date(post.scheduledDate).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
                <Clock className="h-3 w-3 ml-1" />
                <span>
                  {new Date(post.scheduledDate).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            )}
            {post.status === "published" && post.likes !== undefined && (
              <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                <span>❤️ {post.likes.toLocaleString()}</span>
                <span>💬 {post.comments?.toLocaleString()}</span>
              </div>
            )}
          </div>
          <Button variant="ghost" size="icon" className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function AddPostDialog() {
  const [open, setOpen] = useState(false);
  const [caption, setCaption] = useState("");
  const [type, setType] = useState<PostType>("photo");
  const [status, setStatus] = useState<PostStatus>("draft");
  const [scheduledDate, setScheduledDate] = useState("");
  const [hashtags, setHashtags] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would save to a database
    setOpen(false);
    setCaption("");
    setHashtags("");
    setScheduledDate("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Post
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Add New Post Idea</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="caption">Caption</Label>
            <Textarea
              id="caption"
              placeholder="Write your caption..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows={4}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Post Type</Label>
              <Select value={type} onValueChange={(v) => setType(v as PostType)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="photo">Photo</SelectItem>
                  <SelectItem value="video">Video</SelectItem>
                  <SelectItem value="reel">Reel</SelectItem>
                  <SelectItem value="carousel">Carousel</SelectItem>
                  <SelectItem value="story">Story</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as PostStatus)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="backlog">Backlog</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {status === "scheduled" && (
            <div className="space-y-2">
              <Label htmlFor="date">Scheduled Date & Time</Label>
              <Input
                id="date"
                type="datetime-local"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
              />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="hashtags">Hashtags</Label>
            <Input
              id="hashtags"
              placeholder="#hashtag1 #hashtag2"
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Post</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function InstagramPage() {
  const [activeTab, setActiveTab] = useState<PostStatus | "all">("all");

  const tabs: Array<{ id: PostStatus | "all"; label: string }> = [
    { id: "all", label: "All" },
    { id: "scheduled", label: "Scheduled" },
    { id: "draft", label: "Drafts" },
    { id: "published", label: "Published" },
    { id: "backlog", label: "Backlog" },
  ];

  const filteredPosts =
    activeTab === "all"
      ? mockPosts
      : mockPosts.filter((p) => p.status === activeTab);

  const counts = {
    all: mockPosts.length,
    scheduled: mockPosts.filter((p) => p.status === "scheduled").length,
    draft: mockPosts.filter((p) => p.status === "draft").length,
    published: mockPosts.filter((p) => p.status === "published").length,
    backlog: mockPosts.filter((p) => p.status === "backlog").length,
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Instagram className="h-8 w-8 text-pink-500" />
            Instagram Manager
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage your Instagram content pipeline
          </p>
        </div>
        <AddPostDialog />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {(["scheduled", "draft", "published", "backlog"] as PostStatus[]).map((s) => (
          <Card
            key={s}
            className="cursor-pointer hover:border-purple-700/50 transition-colors"
            onClick={() => setActiveTab(s)}
          >
            <CardContent className="p-4">
              <p className="text-2xl font-bold">{counts[s]}</p>
              <p className={`text-sm font-medium capitalize ${statusConfig[s].color}`}>
                {statusConfig[s].label}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 border-b border-[hsl(217.2_32.6%_17.5%)] pb-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px ${
              activeTab === tab.id
                ? "border-purple-500 text-purple-400"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
            <span className="ml-1.5 text-xs opacity-60">
              ({counts[tab.id as keyof typeof counts] ?? mockPosts.length})
            </span>
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Instagram className="h-12 w-12 text-muted-foreground mb-3" />
          <p className="text-muted-foreground">No posts in this category</p>
          <p className="text-sm text-muted-foreground">
            Add a new post to get started
          </p>
        </div>
      )}
    </div>
  );
}
