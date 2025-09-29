import React, { useState } from "react";
import useComments, {
  useReplies,
  type CommentType,
} from "@/hooks/use-comments";
import { useParams } from "react-router-dom";
import { miniCMSFetch } from "@/utils";

type CommentProps = {
  comment: CommentType;
  articleId: string;
  loggedIn: boolean;
  onReplyAdded: () => void;
};

const Comment: React.FC<CommentProps> = ({
  comment,
  articleId,
  loggedIn,
  onReplyAdded,
}) => {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [showReplies, setShowReplies] = useState(false);
  const [replyBody, setReplyBody] = useState("");

  const { data: replies = [], isLoading: loadingReplies } = useReplies(
    articleId,
    comment.id,
    showReplies
  );

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyBody.trim()) return;
    try {
      await miniCMSFetch.post(
        `/articles/${articleId}/comments?parent_id=${comment.id}`,
        {
          body: replyBody,
        }
      );
      setReplyBody("");
      setShowReplyForm(false);
      onReplyAdded();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="mb-4">
      <div className="bg-white p-4 rounded-xl shadow-sm">
        <p className="text-gray-800">{comment.body}</p>
        <div className="text-gray-500 text-sm mt-2 flex gap-4">
          <span>{new Date(comment.created_at).toLocaleString()}</span>

          {loggedIn && (
            <button
              className="text-[#e82c3a] hover:underline"
              onClick={() => setShowReplyForm((prev) => !prev)}
            >
              Reply
            </button>
          )}

          <button
            className="text-accent hover:underline"
            onClick={() => setShowReplies((prev) => !prev)}
          >
            {showReplies ? "Hide Replies" : "View Replies"}
          </button>
        </div>
      </div>

      {showReplyForm && (
        <form
          onSubmit={handleReplySubmit}
          className="ml-6 mt-3 flex flex-wrap gap-2 items-center"
        >
          <input
            type="text"
            value={replyBody}
            onChange={(e) => setReplyBody(e.target.value)}
            placeholder="Write a reply..."
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            type="submit"
            className="bg-[#e82c3a] text-white px-4 py-2 rounded-full hover:bg-[#e82c3a]/90"
          >
            Reply
          </button>
        </form>
      )}

      {showReplies && (
        <div className="ml-6 mt-3">
          {loadingReplies && (
            <p className="text-gray-500">Loading replies...</p>
          )}
          {replies.length === 0 && !loadingReplies && (
            <p className="text-gray-400 text-sm">No replies yet.</p>
          )}
          {replies.map((r) => (
            <Comment
              key={r.id}
              comment={r}
              articleId={articleId}
              loggedIn={loggedIn}
              onReplyAdded={onReplyAdded}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const CommentSection = ({ loggedIn }: { loggedIn: boolean }) => {
  const { id: articleId } = useParams();
  const { data: comments = [], refetch, isLoading } = useComments(articleId!);
  const [body, setBody] = useState("");

  const handleNewComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    try {
      await miniCMSFetch.post(`/articles/${articleId}/comments`, {
        body,
        parent_id: null,
      });
      setBody("");
      refetch();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="mt-10 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Comments</h2>
      {loggedIn ? (
        <form onSubmit={handleNewComment} className="flex flex-wrap gap-2 mb-6">
          <input
            type="text"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write a comment..."
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            type="submit"
            className="bg-[#e82c3a] text-white px-6 py-2 rounded-full hover:bg-[#e82c3a]/90"
          >
            Comment
          </button>
        </form>
      ) : (
        <p className="text-gray-500 mb-6">Login to write a comment or reply.</p>
      )}

      {isLoading && <p className="text-gray-500">Loading comments...</p>}
      {comments.length === 0 && !isLoading && (
        <p className="text-gray-500">No comments yet. Be the first!</p>
      )}

      {comments.map((c) => (
        <Comment
          key={c.id}
          comment={c}
          articleId={articleId!}
          loggedIn={loggedIn}
          onReplyAdded={refetch}
        />
      ))}
    </section>
  );
};

export default CommentSection;
