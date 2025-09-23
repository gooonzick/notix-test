import { type NextRequest, NextResponse } from "next/server";

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: string;
  url: string;
}

export interface SearchResponse {
  results: SearchResult[];
  query: string;
  total: number;
  hasNextPage: boolean;
  nextCursor?: string;
}

const mockData: SearchResult[] = [
  {
    id: "1",
    title: "Next.js Documentation",
    description: "Learn about Next.js features and API.",
    category: "Documentation",
    url: "https://nextjs.org/docs",
  },
  {
    id: "2",
    title: "React Query Guide",
    description: "Powerful data synchronization for React",
    category: "Tutorial",
    url: "https://tanstack.com/query",
  },
  {
    id: "3",
    title: "TypeScript Handbook",
    description:
      "The TypeScript Handbook is a comprehensive guide to TypeScript",
    category: "Documentation",
    url: "https://www.typescriptlang.org/docs",
  },
  {
    id: "4",
    title: "Tailwind CSS Components",
    description: "Beautiful UI components built with Tailwind CSS",
    category: "UI Library",
    url: "https://tailwindui.com",
  },
  {
    id: "5",
    title: "React Hooks Tutorial",
    description: "Learn how to use React Hooks effectively",
    category: "Tutorial",
    url: "https://react.dev/learn",
  },
  {
    id: "6",
    title: "JavaScript Fundamentals",
    description: "Core concepts of JavaScript programming",
    category: "Tutorial",
    url: "https://developer.mozilla.org/docs/Web/JavaScript",
  },
  {
    id: "7",
    title: "CSS Grid Layout",
    description: "Complete guide to CSS Grid layout system",
    category: "Tutorial",
    url: "https://css-tricks.com/snippets/css/complete-guide-grid",
  },
  {
    id: "8",
    title: "Node.js Best Practices",
    description: "Best practices for Node.js development",
    category: "Best Practices",
    url: "https://nodejs.org/en/docs/guides",
  },
  {
    id: "9",
    title: "Web Performance Optimization",
    description: "Techniques to improve web application performance",
    category: "Performance",
    url: "https://web.dev/performance",
  },
  {
    id: "10",
    title: "Git Version Control",
    description: "Essential Git commands and workflows",
    category: "Tools",
    url: "https://git-scm.com/doc",
  },
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.toLowerCase().trim();
  const cursor = searchParams.get("cursor");
  const limit = parseInt(searchParams.get("limit") || "5", 10);

  await new Promise((resolve) =>
    setTimeout(resolve, Math.random() * 800 + 200),
  );

  if (!query) {
    return NextResponse.json({
      results: [],
      query: "",
      total: 0,
      hasNextPage: false,
    } as SearchResponse);
  }

  const filteredResults = mockData.filter(
    (item) =>
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query),
  );

  let startIndex = 0;
  if (cursor) {
    const cursorIndex = filteredResults.findIndex((item) => item.id === cursor);
    startIndex = cursorIndex > -1 ? cursorIndex + 1 : 0;
  }

  const paginatedResults = filteredResults.slice(
    startIndex,
    startIndex + limit,
  );
  const hasNextPage = startIndex + limit < filteredResults.length;
  const nextCursor = hasNextPage
    ? paginatedResults[paginatedResults.length - 1]?.id
    : undefined;

  return NextResponse.json({
    results: paginatedResults,
    query,
    total: filteredResults.length,
    hasNextPage,
    nextCursor,
  } as SearchResponse);
}
