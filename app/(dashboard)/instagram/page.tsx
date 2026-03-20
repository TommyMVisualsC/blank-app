"use client";

import { useState } from "react";
import { mockInstagramPosts } from "@/lib/mock-data";
import { InstagramPost, PostType, PostStatus } from "@/types/index";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Plus, Calendar, Heart, MessageCircle, Eye, Image } from "lucide-react";
import { format } from "date-fns";

const statusVariant: Record<PostStatus, "success" | "info" | "purple" | "warning"> = {
  Scheduled: "info",
  Draft: "warning",
  Published: "success",
  Backlog: "purple",
};

function formatNumber(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}

function PostCard({ post }: { post: InstagramPost }) {
  return (
    <Card className="overflow-hidden hover:border-[var(--primary)]/40 transition-colors">
      {/* Image Placeholder */}
      <div
        className="h-40 flex items-center justify-center"
        style={{ backgroundColor: post.imageColor + "22", borderBottom: `1px solid ${post.imageColor}33` }}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: post.imageColor + "44" }}
        >
          <Image size={24} style={{ color: post.imageColor }} />
        </div>
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Badge variant={statusVariant[post.status]}>{post.status}</Badge>
          <Badge variant="outline">{post.postType}</Badge>
        </div>
        <p className="text-sm text-[var(--foreground)] line-clamp-2 mb-3">
          {post.caption}
        </p>
        {(post.scheduledDate || post.publishedDate) && (
          <div className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)] mb-3">
            <Calendar size={12} />
            <span>
              {format(
                new Date(post.scheduledDate || post.publishedDate!),
                "MMM d, yyyy 'at' h:mm a"
              )}
            </span>
          </div>
        )}
        {post.status === "Published" && (
          <div className="flex items-center gap-3 text-xs text-[var(--muted-foreground)]">
            <span className="flex items-center gap-1">
              <Heart size={12} />
              {formatNumber(post.likes || 0)}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle size={12} />
              {formatNumber(post.comments || 0)}
            </span>
            <span className="flex items-center gap-1">
              <Eye size={12} />
              {formatNumber(post.reach || 0)}
            </span>
          </div>
        )}
        {post.notes && (
          <p className="text-xs text-[var(--muted-foreground)] mt-2 italic truncate">
            Note: {post.notes}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

export default function InstagramPage() {
  const [posts, setPosts] = useState<InstagramPost[]>(mockInstagramPosts);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newPost, setNewPost] = useState({
    caption: "",
    postType: "Post" as PostType,
    status: "Draft" as PostStatus,
    scheduledDate: "",
    notes: "",
  });

  const tabData: { value: PostStatus; label: string }[] = [
    { value: "Scheduled", label: "Scheduled" },
    { value: "Draft", label: "Drafts" },
    { value: "Published", label: "Published" },
    { value: "Backlog", label: "Backlog" },
  ];

  const handleAddPost = () => {
    const post: InstagramPost = {
      id: Date.now().toString(),
      ...newPost,
      imageColor: "#7c3aed",
      likes: 0,
      comments: 0,
      reach: 0,
    };
    setPosts((prev) => [...prev, post]);
    setDialogOpen(false);
    setNewPost({ caption: "", postType: "Post", status: "Draft", scheduledDate: "", notes: "" });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Instagram Manager</h1>
          <p className="text-[var(--muted-foreground)] mt-1">Manage your Instagram content pipeline</p>
        </div>
        <Button onClick={() => setDialogOpen(true)} className="gap-2">
          <Plus size={16} />
          Add New Post
        </Button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {tabData.map((tab) => {
          const count = posts.filter((p) => p.status === tab.value).length;
          return (
            <Card key={tab.value}>
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold">{count}</p>
                <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{tab.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="Scheduled">
        <TabsList className="mb-4">
          {tabData.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
              <span className="ml-1.5 text-xs opacity-60">
                ({posts.filter((p) => p.status === tab.value).length})
              </span>
            </TabsTrigger>
          ))}
        </TabsList>

        {tabData.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {posts
                .filter((p) => p.status === tab.value)
                .map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              {posts.filter((p) => p.status === tab.value).length === 0 && (
                <div className="col-span-full text-center py-12 text-[var(--muted-foreground)]">
                  <Image size={40} className="mx-auto mb-3 opacity-30" />
                  <p>No {tab.label.toLowerCase()} posts yet.</p>
                </div>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Add Post Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Add New Post</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Caption</label>
              <Textarea
                placeholder="Write your caption here..."
                value={newPost.caption}
                onChange={(e) => setNewPost((p) => ({ ...p, caption: e.target.value }))}
                className="min-h-[100px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Post Type</label>
                <Select
                  value={newPost.postType}
                  onValueChange={(v) => setNewPost((p) => ({ ...p, postType: v as PostType }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Post">Post</SelectItem>
                    <SelectItem value="Reel">Reel</SelectItem>
                    <SelectItem value="Story">Story</SelectItem>
                    <SelectItem value="Carousel">Carousel</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Status</label>
                <Select
                  value={newPost.status}
                  onValueChange={(v) => setNewPost((p) => ({ ...p, status: v as PostStatus }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Scheduled">Scheduled</SelectItem>
                    <SelectItem value="Backlog">Backlog</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Scheduled Date</label>
              <Input
                type="datetime-local"
                value={newPost.scheduledDate}
                onChange={(e) => setNewPost((p) => ({ ...p, scheduledDate: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Notes</label>
              <Input
                placeholder="Internal notes..."
                value={newPost.notes}
                onChange={(e) => setNewPost((p) => ({ ...p, notes: e.target.value }))}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddPost} disabled={!newPost.caption}>
              Add Post
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
