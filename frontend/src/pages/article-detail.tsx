import { useParams, Link } from "react-router-dom";
import { Heart, MessageCircle, ArrowLeft } from "lucide-react";
import { useArticle } from "@/hooks";
import Spinner from "@/components/spinner";
import CommentSection from "@/components/comment-section";
import { useAuth } from "@/hooks/use-auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { miniCMSFetch } from "@/utils";

const ArticleDetail = () => {
  const { id } = useParams();
  const { data: article, refetch, isLoading, isError } = useArticle(id);
  const { user } = useAuth();

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: async ({
      articleId,
      is_like,
    }: {
      articleId: number;
      is_like: boolean;
    }) =>
      await miniCMSFetch.post<{ message: string }>(
        `/articles/${articleId}/likes`,
        { is_like }
      ),
    onError: (error) => {
      console.error("Failed to like article:", error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["article", article?.id || ""],
      });
      refetch();
    },
  });

  const handleLike = () => {
    mutate({ articleId: article?.id || 0, is_like: !article?.my_like });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (isError || !article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-4xl text-gray-300 font-semibold">
        <img
          src="/error-illustration.jpg"
          alt="Error"
          className="w-100 h-100 mb-4"
        />
        Error loading article.
        <Link
          to="/"
          className="flex items-center gap-2 text-xl text-accent mt-4 font-semibold hover:underline"
        >
          <ArrowLeft className="w-5 h-5" /> Go Back to Articles
        </Link>
      </div>
    );
  }
  return (
    <main className="min-h-screen bg-[#fffbf9] text-[#232528] py-10 px-5 md:px-10">
      <div className="w-full flex flex-wrap gap-2 mb-30 justify-between items-center max-w-6xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-2 text-[#e82c3a] font-semibold hover:underline"
        >
          <ArrowLeft className="w-5 h-5" /> Back to articles
        </Link>
        {article?.author?.id === user?.id && (
          <Link
            to={`/edit/article/${article.id}`}
            className="px-4 py-2 bg-[#e82c3a] text-white rounded-full hover:bg-[#e82c3a]/90 transition"
          >
            Edit Article
          </Link>
        )}
      </div>

      <div className=" max-w-6xl mx-auto overflow-hidden">
        <h1 className="text-5xl font-bold mb-4 text-[#232528]">
          {article.title}
        </h1>
        {article?.cover_image_path && (
          <img
            src={`${import.meta.env.VITE_API_URI}/storage/${
              article?.cover_image_path
            }`}
            alt={article.title}
            className="w-full h-100 rounded-xl object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}

        <div className="p-8">
          <p className="text-gray-600 mb-4">
            By <span className="font-semibold">{article?.author?.name}</span> •{" "}
            {new Date(article.created_at).toLocaleDateString()}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {article?.tags?.map((tag) => (
              <span
                key={tag.slug}
                className="bg-[#e82c3a] text-white text-sm font-semibold px-3 py-1 rounded-full shadow-sm"
              >
                {tag.name}
              </span>
            ))}
          </div>

          <div className="flex gap-6 items-center text-gray-500 mb-6">
            <div className="flex items-center gap-1.5">
              <button onClick={handleLike} disabled={!user}>
                {isPending ? (
                  <Spinner />
                ) : (
                  <Heart
                    className={`w-5 h-5 ${
                      article?.my_like ? "text-[#e82c3a]" : "text-gray-400"
                    }`}
                  />
                )}
              </button>
              <span>{article.like_count || 0}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MessageCircle className="w-5 h-5 text-gray-400" />
              <span>{article.comment_count || 0}</span>
            </div>
          </div>

          <div className="prose prose-md max-w-none text-gray-800">
            <p>{article.body}</p>
          </div>
        </div>
      </div>
      <CommentSection loggedIn={true} />
    </main>
  );
};

export default ArticleDetail;
