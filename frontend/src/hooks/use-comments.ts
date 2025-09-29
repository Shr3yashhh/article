import { useQuery } from "@tanstack/react-query";
import { miniCMSFetch } from "@/utils";

export type CommentType = {
  id: number;
  depth: number;
  parent_id: number | null;
  user_id: number;
  article_id: number;
  body: string;
  created_at: string;
  updated_at: string;
};

const fetchComments = async (articleId: string) => {
  const res = await miniCMSFetch.get<{
    payload: { data: CommentType[] };
  }>(`/articles/${articleId}/comments`);
  return res.payload.data;
};

export const useReplies = (
  articleId: string,
  commentId: number,
  enabled: boolean
) => {
  return useQuery<CommentType[]>({
    queryKey: ["replies", articleId, commentId],
    queryFn: async () => {
      const res = await miniCMSFetch.get<{
        payload: { data: CommentType[] };
      }>(`/articles/${articleId}/comments/${commentId}/depth`);
      return res.payload.data;
    },
    enabled,
  });
};

const useComments = (articleId: string) => {
  return useQuery({
    queryKey: ["comments", articleId],
    queryFn: () => fetchComments(articleId),
    enabled: !!articleId,
  });
};

export default useComments;
