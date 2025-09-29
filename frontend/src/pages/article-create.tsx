import React, { useState } from "react";
import TagSearchFilter, {
  type TagOption,
} from "@/components/tag-search-filter";
import { miniCMSFetch } from "@/utils";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosRequestHeaders } from "axios";

const ArticleCreatePage: React.FC = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [tags, setTags] = useState<TagOption[]>([]);
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationFn: async () => {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("body", body);
      if (coverImage) formData.append("cover_image", coverImage);
      tags.forEach((tag) => formData.append("tags[]", tag.value));

      const res = await miniCMSFetch.post<{
        payload: { data: { id: number } };
      }>("/articles", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        } as AxiosRequestHeaders,
      });
      return res.payload.data;
    },
    onSuccess: (data) => {
      // 🔹 Invalidate all articles queries to refresh lists
      queryClient.invalidateQueries({ queryKey: ["articles"] });

      setSuccess("Article created successfully!");
      setTimeout(() => navigate(`/articles/${data.id}`), 1500);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("");
    mutate();
  };

  return (
    <main className="max-w-3xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-center mb-10">
        Create <span className="text-accent">New</span> Article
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
        </div>

        <div>
          <label className="block font-semibold mb-2">Tags</label>
          <TagSearchFilter
            value={tags}
            onChange={setTags}
            placeholder="Search & select tags..."
            allowCreate
          />
        </div>

        {error && (
          <p className="text-red-500 text-sm">Failed to create article</p>
        )}
        {success && <p className="text-green-500 text-sm">{success}</p>}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isPending}
            className="bg-accent text-white font-semibold px-6 py-2 rounded-full hover:bg-accent/90 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
          >
            {isPending ? "Creating..." : "Create Article"}
          </button>
        </div>
      </form>
    </main>
  );
};

export default ArticleCreatePage;
