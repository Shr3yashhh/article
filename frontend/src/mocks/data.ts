export const MOCK_ARTICLES = [
  {
    id: 1,
    title: "Getting Started with React Query",
    body: "<h1>React Query is awesome!</h1><p>It simplifies data fetching...</p>",
    coverImage: "https://picsum.photos/seed/1/800/400",
    author: { id: 101, name: "Ashish Shakya" },
    tags: [
      { id: 1, name: "react" },
      { id: 2, name: "typescript" },
    ],
    likesCount: 42,
    comments: [
      {
        id: 1,
        body: "Great article!",
        author: { id: 102, name: "Jane Doe" },
        createdAt: "2025-09-26T10:00:00Z",
      },
    ],
    createdAt: "2025-09-25T14:30:00Z",
  },
];
