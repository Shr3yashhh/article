import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Card from "../card";
import type { Article } from "@/types";

// 🧱 Mock react-router-dom Link
vi.mock("react-router-dom", () => ({
  Link: ({ to, children }: { to: string; children: React.ReactNode }) => (
    <a href={to} data-testid="mock-link">
      {children}
    </a>
  ),
}));

// 🧱 Stub env
beforeEach(() => {
  vi.stubEnv("VITE_API_URI", "http://localhost");
});

// 🧱 Example article
const mockArticle: Article = {
  id: 1,
  user_id: 10,
  title: "Test Article",
  body: "This is a test article body.",
  author: { id: 10, name: "John Doe", email: "john.doe@example.com" },
  tags: [
    {
      id: 1,
      name: "React",
      slug: "react",
      created_at: "2025-09-29T00:00:00Z",
      updated_at: "2025-09-29T00:00:00Z",
      pivot: { article_id: 1, tag_id: 1 },
    },
    {
      id: 2,
      name: "JS",
      slug: "js",
      created_at: "2025-09-29T00:00:00Z",
      updated_at: "2025-09-29T00:00:00Z",
      pivot: { article_id: 1, tag_id: 2 },
    },
    {
      id: 3,
      name: "CSS",
      slug: "css",
      created_at: "2025-09-29T00:00:00Z",
      updated_at: "2025-09-29T00:00:00Z",
      pivot: { article_id: 1, tag_id: 3 },
    },
    {
      id: 4,
      name: "Extra",
      slug: "extra",
      created_at: "2025-09-29T00:00:00Z",
      updated_at: "2025-09-29T00:00:00Z",
      pivot: { article_id: 1, tag_id: 4 },
    },
  ],
  cover_image_path: "cover.jpg",
  cover_image_url: "http://localhost/storage/cover.jpg",
  created_at: "2025-09-29T00:00:00Z",
  updated_at: "2025-09-29T00:00:00Z",
  my_like: true,
  like_count: 5,
  comment_count: 2,
};

describe("<Card />", () => {
  it("renders title, author, and first 3 tags", () => {
    render(<Card article={mockArticle} />);
    expect(screen.getByText("Test Article")).toBeInTheDocument();
    expect(screen.getByText("John Doe")).toBeInTheDocument();

    // only 3 tags rendered
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("JS")).toBeInTheDocument();
    expect(screen.getByText("CSS")).toBeInTheDocument();
    expect(screen.queryByText("Extra")).not.toBeInTheDocument();
  });

  it("renders correct image src using env var", () => {
    render(<Card article={mockArticle} />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute(
      "src",
      `http://localhost/storage/${mockArticle.cover_image_path}`
    );
    expect(img).toHaveAttribute(
      "alt",
      expect.stringContaining(mockArticle.title)
    );
  });

  it("displays like and comment counts", () => {
    render(<Card article={mockArticle} />);
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("applies red heart when liked", () => {
    render(<Card article={mockArticle} />);
    const heart = screen.getByTestId("heart-icon");
    expect(heart).toHaveAttribute("data-like", "true");
    expect(heart).toBeInTheDocument();
  });

  it("hides author when isSelf is true", () => {
    render(<Card article={mockArticle} isSelf />);
    expect(screen.queryByText("John Doe")).not.toBeInTheDocument();
  });

  it("renders correct article link", () => {
    render(<Card article={mockArticle} />);
    const link = screen.getByTestId("mock-link");
    expect(link).toHaveAttribute("href", `/articles/${mockArticle.id}`);
  });

  it("renders formatted date", () => {
    render(<Card article={mockArticle} />);
    const formatted = new Date(mockArticle.created_at).toLocaleDateString();
    expect(screen.getByText(formatted)).toBeInTheDocument();
  });
});
