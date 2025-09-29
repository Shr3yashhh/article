import type { Article, Meta } from "@/types";
import { miniCMSFetch } from "@/utils";
import { useQuery } from "@tanstack/react-query";

const fetchArticles = async (
  query: string,
  tags: string,
  page: number,
  userId?: number
) => {
  const params = new URLSearchParams({
    page: page.toString(),
    per_page: "10",
  });

  if (query) {
    params.append("search", query);
  }
  if (tags) {
    params.append("tags", tags);
  }
  if (userId) {
    params.append("__eq_user_id", userId?.toString());
  }

  const response = await miniCMSFetch.get<{
    payload: { data: Article[]; meta: Meta };
  }>(`/articles?${params.toString()}`);
  return response;
};

const useArticles = (
  searchQuery: string,
  selectedTags: string,
  page: number,
  userId?: number
) => {
  return useQuery({
    queryKey: [
      "articles",
      { q: searchQuery, tags: selectedTags, page, userId },
    ],
    queryFn: () => fetchArticles(searchQuery, selectedTags, page, userId),
  });
};

export default useArticles;
