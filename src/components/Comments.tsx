"use client";

import { databases } from "@/models/client/config";
import { commentCollection, db } from "@/models/name";
import { useAuthStore } from "@/store/Auth";
import { cn } from "@/lib/utils";
import convertDateToRelativeTime from "@/utils/relativeTime";
import slugify from "@/utils/slugify";
import { IconTrash } from "@tabler/icons-react";
import { ID, Models } from "appwrite";
import Link from "next/link";
import React from "react";

// Define a type for the comment document
export interface CommentDoc extends Models.Document {
  content: string;
  type: "question" | "answer";
  typeId: string;
  authorId: string;
  author?: {
    $id: string;
    name: string;
    reputation?: number;
  };
}

interface CommentsProps {
  comments?: Models.DocumentList<CommentDoc>;
  type: "question" | "answer";
  typeId: string;
  className?: string;
}

const Comments = ({
  comments: initialComments,
  type,
  typeId,
  className,
}: CommentsProps) => {
  const [comments, setComments] = React.useState<
    Models.DocumentList<CommentDoc>
  >({
    total: initialComments?.total || 0,
    documents: initialComments?.documents || [],
  });

  const [newComment, setNewComment] = React.useState("");
  const { user } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;

    try {
      const response = await databases.createDocument(
        db,
        commentCollection,
        ID.unique(),
        {
          content: newComment.trim(),
          authorId: user.$id,
          type,
          typeId,
        }
      );

      // Fix TS type issue by casting via unknown
      const newCommentDoc: CommentDoc = {
        ...(response as unknown as CommentDoc),
        author: {
          $id: user.$id,
          name: (user as any).name || "user",
          reputation: (user as any).reputation || 0,
        },
      };

      setComments((prev) => ({
        total: prev.total + 1,
        documents: [newCommentDoc, ...prev.documents],
      }));
      setNewComment("");
    } catch (error: any) {
      window.alert(error?.message || "Error creating comment");
    }
  };

  const deleteComment = async (commentId: string) => {
    try {
      await databases.deleteDocument(db, commentCollection, commentId);
      setComments((prev) => ({
        total: prev.total - 1,
        documents: prev.documents.filter((c) => c.$id !== commentId),
      }));
    } catch (error: any) {
      window.alert(error?.message || "Error deleting comment");
    }
  };

  return (
    <div className={cn("flex flex-col gap-2 pl-4", className)}>
      {comments.documents.length === 0 ? (
        <p className="text-gray-400 text-sm">No comments yet.</p>
      ) : (
        comments.documents.map((comment) => (
          <React.Fragment key={comment.$id}>
            <hr className="border-white/40" />
            <div className="flex gap-2 items-start">
              <p className="text-sm leading-snug text-gray-200">
                {comment.content} –{" "}
                {comment.author ? (
                  <Link
                    href={`/users/${comment.authorId}/${slugify(
                      comment.author.name
                    )}`}
                    className="text-orange-500 hover:text-orange-600"
                  >
                    {comment.author.name}
                  </Link>
                ) : (
                  <span className="text-gray-500">Unknown user</span>
                )}{" "}
                <span className="opacity-60 text-xs">
                  {convertDateToRelativeTime(new Date(comment.$createdAt))}
                </span>
              </p>

              {user?.$id === comment.authorId && (
                <button
                  onClick={() => deleteComment(comment.$id)}
                  className="shrink-0 text-red-500 hover:text-red-600"
                  title="Delete comment"
                >
                  <IconTrash className="h-4 w-4" />
                </button>
              )}
            </div>
          </React.Fragment>
        ))
      )}

      <hr className="border-white/40 mt-2" />
      {!user ? <p className="mt-2 text-sm text-neutral-400"><Link href="/login" className="font-semibold text-orange-400 hover:underline">Login</Link> to comment.</p> : (
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 mt-2 sm:flex-row sm:items-center">
        <textarea
          className="w-full rounded-md border border-white/20 bg-white/10 p-2 text-white outline-none"
          rows={1}
          placeholder="Add a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button
          type="submit"
          className="shrink-0 rounded bg-orange-500 px-4 py-2 font-bold text-white hover:bg-orange-600"
        >
          Add Comment
        </button>
      </form>)}
    </div>
  );
};

export default Comments;
