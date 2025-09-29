import useArticles from "@/hooks/use-articles";
import { Card, Spinner } from "@/components";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";

const DashboardPage = () => {
  const { user } = useAuth();
  const { data, isLoading, isError } = useArticles("", "", 1, user?.id);

  const articles = data?.payload?.data || [];

  return (
    <main className="min-h-screen max-w-6xl mx-auto py-20 px-10">
      <h1 className="text-5xl font-bold text-center">
        My <span className="text-accent">Articles</span>
      </h1>
      <p className="text-gray-500 text-center mt-3">
        Manage and track all the articles you’ve created.
      </p>

      {/* Loading */}
      {isLoading && (
        <div className="flex justify-center mt-20">
          <Spinner />
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="text-center text-red-500 mt-20 text-lg">
          Failed to load your articles. Please try again later.
        </div>
      )}

      {/* Empty State */}
      {!isLoading && articles.length === 0 && (
        <div className="text-center mt-20 text-lg text-gray-500">
          You haven’t created any articles yet.
          <div className="mt-5">
            <Link
              to="/articles/create"
              className="bg-accent text-white px-6 py-3 rounded-full hover:bg-accent/90 transition"
            >
              Create Your First Article
            </Link>
          </div>
        </div>
      )}

      {/* Articles Grid */}
      {articles.length > 0 && (
        <section className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link key={article.id} to={`/articles/${article.id}`}>
              <Card article={article} isSelf />
            </Link>
          ))}
        </section>
      )}
    </main>
  );
};

export default DashboardPage;
