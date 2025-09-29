import type { Article } from "@/types";
import { miniCMSFetch } from "@/utils";
import { useQuery } from "@tanstack/react-query";

const fetchArticle = async (id: string | undefined) => {
  if (!id) throw new Error("Article ID is required");

  const response = await miniCMSFetch.get<{
    payload: {
      data: Article;
    };
  }>(`/articles/${id}`);
  return response.payload.data;
};

const useArticle = (id: string | undefined) => {
  return useQuery({
    queryKey: ["article", id],
    queryFn: () => fetchArticle(id),
    enabled: !!id,
  });
};

export default useArticle;
