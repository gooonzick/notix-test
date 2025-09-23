"use client";

import { ExternalLink, Loader2 } from "lucide-react";
import { useEffect } from "react";
import type { SearchResult } from "@/app/api/search/route";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

interface SearchResultsProps {
  results: SearchResult[];
  query: string;
  total: number;
  isLoading?: boolean;
  isError?: boolean;
  hasNextPage?: boolean;
  onLoadMore?: () => void;
  isLoadingMore?: boolean;
  enableInfiniteScroll?: boolean;
}

export function SearchResults({
  results,
  query,
  total,
  isLoading,
  isError,
  hasNextPage,
  onLoadMore,
  isLoadingMore,
  enableInfiniteScroll = true,
}: SearchResultsProps) {
  const { elementRef, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: "100px",
    enabled: enableInfiniteScroll && hasNextPage && !isLoadingMore,
  });

  useEffect(() => {
    if (isIntersecting && hasNextPage && !isLoadingMore && onLoadMore) {
      onLoadMore();
    }
  }, [isIntersecting, hasNextPage, isLoadingMore, onLoadMore]);
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        <span className="ml-2 text-muted-foreground">Searching...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-8">
        <p className="text-destructive">
          Error occurred while searching. Please try again.
        </p>
      </div>
    );
  }

  if (!query) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">
          Enter a search term to find results
        </p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No results found for "{query}"</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {results.length} of {total} results for "{query}"
        </p>
      </div>

      <div className="space-y-4">
        {results.map((result) => (
          <Card key={result.id} className="transition-shadow hover:shadow-md">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1 flex-1">
                  <CardTitle className="text-lg leading-tight">
                    {result.title}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                      {result.category}
                    </span>
                  </div>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <a
                    href={result.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span className="sr-only">Open link</span>
                  </a>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <CardDescription className="text-sm leading-relaxed">
                {result.description}
              </CardDescription>
              <p className="mt-2 text-xs text-muted-foreground truncate">
                {result.url}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {hasNextPage && (
        <div className="flex flex-col items-center pt-4 space-y-4">
          {/* Intersection observer trigger element */}
          <div ref={elementRef} className="h-1 w-full" />

          {isLoadingMore && (
            <div className="flex items-center justify-center py-4">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              <span className="ml-2 text-sm text-muted-foreground">
                Loading more results...
              </span>
            </div>
          )}

          {/* Fallback load more button */}
          {!enableInfiniteScroll && (
            <Button
              variant="outline"
              onClick={onLoadMore}
              disabled={isLoadingMore}
              className="min-w-[120px]"
            >
              {isLoadingMore ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Loading...
                </>
              ) : (
                "Load More"
              )}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
