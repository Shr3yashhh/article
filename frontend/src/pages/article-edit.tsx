import React, { useEffect, useState } from "react";
import TagSearchFilter, {
  type TagOption,
} from "@/components/tag-search-filter";
import { miniCMSFetch } from "@/utils";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useArticle } from "@/hooks";
import type { Article } from "@/types";
import type { AxiosRequestHeaders } from "axios";

const ArticleEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: article,
    isLoading: fetching,
    error: fetchError,
  } = useArticle(id);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [tags, setTags] = useState<TagOption[]>([]);
  const [success, setSuccess] = useState("");

  // 🔹 Prefill when article is loaded
  useEffect(() => {
    if (article) {
      setTitle(article.title);
      setBody(article.body);
      setTags(
        article.tags.map((t) => ({
          label: t.name,
          value: String(t.id),
        }))
      );
    }
  }, [article]);

  // 🔹 Mutation for updating article
  const {
    mutate,
    isPending,
    error: updateError,
  } = useMutation({
    mutationFn: async () => {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("body", body);
      if (coverImage) formData.append("cover_image", coverImage);
      tags.forEach((tag) => formData.append("tags[]", tag.value));
      const res = await miniCMSFetch.put<{ payload: { data: Article } }>(
        `/articles/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          } as AxiosRequestHeaders,
        }
      );
      return res.payload.data;
    },
    onSuccess: () => {
      setSuccess("Article updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["article", id] });
      setTimeout(() => navigate(`/articles/${id}`), 1500);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate();
  };

  if (fetching) {
    return (
      <main className="max-w-3xl mx-auto py-16 px-6 text-center">
        <p className="text-gray-500">Loading article...</p>
      </main>
    );
  }

  if (fetchError) {
    return (
      <main className="max-w-3xl mx-auto py-16 px-6 text-center">
        <p className="text-red-500">Failed to load article.</p>
      </main>
    );
  }

  return (
    <main className="max-w-3xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-center mb-10">
        Edit <span className="text-accent">Article</span>
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-border rounded-2xl shadow p-8 space-y-6"
      >
        <div>
          <label className="block font-semibold mb-2">Title</label>
          <input
            type="text"
            className="w-full border border-border rounded-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-accent"
            placeholder="Enter article title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Body</label>
          <textarea
            className="w-full border border-border rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-accent min-h-[180px]"
            placeholder="Write your article content here..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block font-semibold mb-2">Cover Image</label>
          <input
            type="file"
            accept="image/*"
            className="w-full border border-border rounded-full px-5 py-2 focus:outline-none"
            onChange={(e) => setCoverImage(e.target.files?.[0] || null)}
          />
          {article?.cover_image_path && !coverImage && (
            <img
              src={`${import.meta.env.VITE_API_URI}/storage/${
                article.cover_image_path
              }`}
              alt="Current Cover"
              className="w-20 h-20 mt-2 object-cover rounded-md"
            />
          )}
        </div>
        <div>
          <label className="block font-semibold mb-2">Tags</label>
          <TagSearchFilter
            value={tags}
            onChange={setTags}
            placeholder="Search & select tags..."
          />
        </div>
        {updateError && (
          <p className="text-red-500 text-sm">
            {(updateError as Error)?.message || "Failed to update article"}
          </p>
        )}
        {success && <p className="text-green-500 text-sm">{success}</p>}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isPending}
            className="bg-accent text-white font-semibold px-6 py-2 rounded-full hover:bg-accent/90 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
          >
            {isPending ? "Updating..." : "Update Article"}
          </button>
        </div>
      </form>
    </main>
  );
};

export default ArticleEditPage;
