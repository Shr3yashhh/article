import { Card, Spinner } from "@/components";
import Modal from "@/components/modal";
import TagSearchFilter, {
  type TagOption,
} from "@/components/tag-search-filter";
import { useArticles } from "@/hooks";
import { CommandIcon, SearchIcon, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  const [selectedTag, setSelectedTag] = useState<TagOption[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const handleModalOpen = () => {
    setShowModal(true);
  };

  const { data, isLoading, isError } = useArticles(
    search,
    selectedTag.map((tag) => tag.value).join(","),
    page
  );

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [data]);

  const meta = data?.payload.meta;

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= (meta?.last_page || 1)) {
      setPage(newPage);
    }
  };

  return (
    <main className="min-h-screen max-w-6xl mx-auto py-20 px-10">
      <h1 className="text-6xl font-bold text-center">
        Discover Our <span className="text-accent">Latest</span> Articles.
      </h1>
      <div className="text-2xl text-center mt-4">
        Find the most recent stories and articles from mini CMS.
      </div>

      <div className="flex items-center justify-center gap-2 w-full mt-10">
        <div className="relative max-w-[500px] w-full">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Which article is in your mind?"
            className="border bg-white border-border p-5 px-10 w-full rounded-full focus:outline-none focus:ring-2 focus:ring-accent placeholder:text-center"
          />
          <SearchIcon className="left-3 top-5 absolute" />
          <span className="right-3 top-5 absolute flex text-md items-center text-accent">
            <CommandIcon className="w-4 h-4" /> K
          </span>
        </div>
        <button
          onClick={handleModalOpen}
          className="p-4 border border-border rounded-full hover:bg-accent hover:cursor-pointer hover:text-white transition"
        >
          <SlidersHorizontal />
        </button>
      </div>

      {selectedTag.length > 0 && (
        <div className="flex justify-center flex-wrap gap-3 mt-6 items-center">
          <span>Your Searched for tags:</span>
          {selectedTag.map((tag) => (
            <span
              key={tag.value}
              onClick={() =>
                setSelectedTag((prev) =>
                  prev.filter((t) => t.value !== tag.value)
                )
              }
              className="hover:cursor-pointer flex items-center gap-1 bg-accent text-white text-sm font-semibold px-4 py-2 rounded-full shadow-sm"
            >
              {tag.label} <X className="w-3 h-3" />
            </span>
          ))}
        </div>
      )}
      <section>
        {isLoading && (
          <div className="text-center text-2xl font-semibold mt-20">
            <Spinner />
          </div>
        )}
        {isError && (
          <div className="text-center text-2xl font-semibold mt-20 text-red-500">
            Error fetching articles. Please try again later.
          </div>
        )}
        {data?.payload.data.length === 0 && !isLoading && (
          <div className="flex flex-col gap-2 max-w-md mx-auto">
            <div className="text-center text-2xl font-semibold mt-20">
              No articles found.
              <br />
              <span className="text-accent">Would you like to create one?</span>
            </div>
            <Link
              to="/create/article"
              className="border border-border px-4 py-3 text-center rounded-full text-lg bg-accent text-white hover:bg-accent/80 font-medium transition"
            >
              Create New Article
            </Link>
          </div>
        )}

        {(data?.payload?.data?.length || 0) > 0 && (
          <div className="text-gray-600 my-10 flex justify-end">
            Showing
            <span className="text-accent">
              &nbsp;
              {(meta?.current_page || 0) * (data?.payload?.data?.length || 0)}
            </span>
            &nbsp;of&nbsp;
            <span className="text-accent">&nbsp;{meta?.total}</span>
            &nbsp;articles
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {data?.payload.data.map((article) => (
            <Link to={`/articles/${article.id}`} key={article.id}>
              <Card article={article} />
            </Link>
          ))}
        </div>

        {/* Pagination */}
        {meta && meta.last_page > 1 && (
          <div className="flex justify-center items-center mt-12 gap-2 flex-wrap">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 rounded-full border border-border hover:bg-accent hover:text-white transition disabled:opacity-50"
            >
              Previous
            </button>
            {Array.from({ length: meta.last_page }, (_, i) => i + 1).map(
              (p) => (
                <button
                  key={p}
                  onClick={() => handlePageChange(p)}
                  className={`px-4 py-2 rounded-full border border-border transition hover:bg-accent hover:text-white ${
                    p === page
                      ? "bg-accent text-white"
                      : "bg-white text-gray-700"
                  }`}
                >
                  {p}
                </button>
              )
            )}
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === meta.last_page}
              className="px-4 py-2 rounded-full border border-border hover:bg-accent hover:text-white transition disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </section>
      <Modal show={showModal} onClose={() => setShowModal(false)}>
        <h2 className="text-xl font-semibold mb-4 text-center">Select Tags</h2>
        <div className="flex justify-center mt-10">
          <TagSearchFilter value={selectedTag} onChange={setSelectedTag} />
        </div>
        <div className="flex mt-10 justify-end">
          <button
            onClick={() => setShowModal(false)}
            className="bg-accent text-white font-medium px-6 py-2 rounded-full shadow hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent disabled:bg-gray-300 disabled:text-gray-600 disabled:cursor-not-allowed transition"
          >
            Close
          </button>
        </div>
      </Modal>
    </main>
  );
};

export default HomePage;
