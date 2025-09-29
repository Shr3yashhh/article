import React from "react";
import { Link } from "react-router-dom";
import type { Article } from "@/types";
import { Heart, MessageCircle } from "lucide-react";

type CardProps = {
  article: Article;
  isSelf?: boolean;
};

const Card: React.FC<CardProps> = ({ article, isSelf }) => {
  return (
    <Link
      to={`/articles/${article.id}`}
      className="block bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl group"
    >
      <div className="relative">
        <img
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
          src={`${import.meta.env.VITE_API_URI}/storage/${
            article.cover_image_path
          }`}
          alt={`Cover for ${article.title}`}
        />

        {/* Tags overlay */}
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
          {article.tags.slice(0, 3).map((tag) => (
            <span
              key={tag.slug}
              className="bg-accent text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm"
            >
              {tag.name}
            </span>
          ))}
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 rounded-2xl pointer-events-none" />
      </div>

      <div className="p-5">
        <h2
          title={article.title}
          className="text-xl truncate font-bold text-gray-900 mb-2 group-hover:text-[#e82c3a] transition-colors duration-300"
        >
          {article.title}
        </h2>
        {isSelf ? null : (
          <p className="text-sm text-gray-500 mb-4">
            By{" "}
            <span className="font-semibold text-gray-700">
              {article.author.name}
            </span>
          </p>
        )}

        <div className="flex justify-between items-center text-gray-500 text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Heart
                data-testid="heart-icon"
                className={`w-4 h-4 ${
                  article?.my_like ? "text-[#e82c3a]" : "text-gray-400"
                }`}
                data-like={article?.my_like ? "true" : "false"}
              />
              <span className="text-gray-600">{article.like_count || 0}</span>
            </div>

            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-gray-400" />
              <span className="text-gray-600">
                {article.comment_count || 0}
              </span>
            </div>
          </div>

          <span className="text-xs text-gray-400">
            {new Date(article.created_at).toLocaleDateString()}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default Card;
