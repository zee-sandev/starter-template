"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Badge } from "@workspace/ui/components/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import { Alert, AlertDescription } from "@workspace/ui/components/alert";
import { orpcClient } from "@/lib/orpc/orpc.client";
import { CreatePostDialog } from "./CreatePostDialog";
import { EditPostDialog } from "./EditPostDialog";
import { DeletePostDialog } from "./DeletePostDialog";
import { ProtectedRoute } from "@/lib/auth/protected-route";

type Post = {
  postId: string;
  title: string;
  content: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  createdAt: Date;
  publishedAt: Date | null;
  authorId: string;
  tenantId: string;
  updatedAt: Date;
};

function PostsPageContent() {
  const t = useTranslations("posts");
  const tCommon = useTranslations("common");

  const [posts, setPosts] = useState<Post[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Edit dialog state
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);

  // Delete dialog state
  const [deletingPost, setDeletingPost] = useState<Post | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const fetchPosts = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await orpcClient.posts.list({
        page: 1,
        pageSize: 100,
      });
      setPosts(response.items);
    } catch (err: any) {
      console.error("Failed to fetch posts:", err);
      setError(err.message || "Failed to load posts. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<
      string,
      "default" | "secondary" | "destructive" | "outline"
    > = {
      DRAFT: "secondary",
      PUBLISHED: "default",
      ARCHIVED: "outline",
    };

    return (
      <Badge variant={variants[status] || "default"}>
        {t(`status.${status.toLowerCase()}`)}
      </Badge>
    );
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "-";
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(date));
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setEditDialogOpen(true);
  };

  const handleDelete = (post: Post) => {
    setDeletingPost(post);
    setDeleteDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
          <p className="text-muted-foreground">{t("list.title")}</p>
        </div>
        <CreatePostDialog onSuccess={fetchPosts} />
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Search and Table */}
      <Card>
        <CardHeader>
          <CardTitle>{t("list.title")}</CardTitle>
          <CardDescription>
            Manage your posts with full CRUD operations via oRPC API
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Input
              placeholder={t("list.search")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-sm"
              disabled={isLoading}
            />

            {isLoading ? (
              <div className="text-center py-12">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
                <p className="text-muted-foreground">Loading posts...</p>
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                {posts.length === 0 ? "No posts found. Create your first post!" : t("list.empty")}
              </div>
            ) : (
              <div className="border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t("fields.title")}</TableHead>
                      <TableHead>{t("fields.status")}</TableHead>
                      <TableHead>{t("fields.createdAt")}</TableHead>
                      <TableHead>{t("fields.publishedAt")}</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPosts.map((post) => (
                      <TableRow key={post.postId}>
                        <TableCell className="font-medium">
                          {post.title}
                        </TableCell>
                        <TableCell>{getStatusBadge(post.status)}</TableCell>
                        <TableCell>{formatDate(post.createdAt)}</TableCell>
                        <TableCell>{formatDate(post.publishedAt)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEdit(post)}
                            >
                              {tCommon("button.edit")}
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDelete(post)}
                            >
                              {tCommon("button.delete")}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      {editingPost && (
        <EditPostDialog
          post={editingPost}
          open={editDialogOpen}
          onOpenChange={setEditDialogOpen}
          onSuccess={fetchPosts}
        />
      )}

      {/* Delete Dialog */}
      {deletingPost && (
        <DeletePostDialog
          post={deletingPost}
          open={deleteDialogOpen}
          onOpenChange={setDeleteDialogOpen}
          onSuccess={fetchPosts}
        />
      )}
    </div>
  );
}

export default function PostsPage() {
  return (
    <ProtectedRoute>
      <PostsPageContent />
    </ProtectedRoute>
  );
}
