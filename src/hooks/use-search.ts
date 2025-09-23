"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import type { SearchResponse } from "@/app/api/search/route";

interface UseSearchOptions {
  query: string;
  enabled?: boolean;
}

async function searchApi({
  query,
  cursor,
  limit = 5,
}: {
  query: string;
  cursor?: string;
  limit?: number;
}): Promise<SearchResponse> {
  const params = new URLSearchParams({
    q: query,
    limit: limit.toString(),
  });

  if (cursor) {
    params.set("cursor", cursor);
  }

  const response = await fetch(`/api/search?${params.toString()}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Search failed: ${response.statusText}`);
  }

  return response.json();
}

export function useSearch({ query, enabled = true }: UseSearchOptions) {
  const queryResult = useInfiniteQuery({
    queryKey: ["search", query],
    queryFn: ({ pageParam }) =>
      searchApi({
        query,
        cursor: pageParam,
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) =>
      lastPage.hasNextPage ? lastPage.nextCursor : undefined,
    enabled: enabled && query.trim().length > 0,
    staleTime: 1000 * 60 * 1,
  });

  const allResults =
    queryResult.data?.pages.flatMap((page) => page.results) ?? [];
  const totalResults = queryResult.data?.pages[0]?.total ?? 0;
  const hasNextPage = queryResult.hasNextPage;
  const isLoadingMore = queryResult.isFetchingNextPage;

  return {
    results: allResults,
    total: totalResults,
    query,
    isLoading: queryResult.isLoading,
    isError: queryResult.isError,
    error: queryResult.error,
    hasNextPage,
    isLoadingMore,
    fetchNextPage: queryResult.fetchNextPage,
    refetch: queryResult.refetch,
  };
}
