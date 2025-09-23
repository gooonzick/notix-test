"use client";

import { Suspense } from "react";
import { SearchInput } from "@/components/search-input";
import { SearchResults } from "@/components/search-results";
import { useDebounce } from "@/hooks/use-debounce";
import { useSearch } from "@/hooks/use-search";
import { useSearchParamsState } from "@/hooks/use-search-params";

function SearchPageContent() {
  const [query, setQuery] = useSearchParamsState("q");
  const debouncedQuery = useDebounce(query, 300);

  const {
    results,
    total,
    isLoading,
    isError,
    hasNextPage,
    isLoadingMore,
    fetchNextPage,
  } = useSearch({
    query: debouncedQuery,
  });

  const handleLoadMore = () => {
    if (hasNextPage && !isLoadingMore) {
      fetchNextPage();
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="space-y-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight">Search</h1>
          <p className="text-muted-foreground">
            Find documentation, tutorials, and resources
          </p>
        </div>

        <div className="space-y-6">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search for documentation, tutorials..."
            className="max-w-2xl"
          />

          <SearchResults
            results={results}
            query={debouncedQuery}
            total={total}
            isLoading={isLoading}
            isError={isError}
            hasNextPage={hasNextPage}
            isLoadingMore={isLoadingMore}
            onLoadMore={handleLoadMore}
          />
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold tracking-tight">Search</h1>
              <p className="text-muted-foreground">
                Find documentation, tutorials, and resources
              </p>
            </div>
            <div className="animate-pulse">
              <div className="h-10 bg-muted rounded-md max-w-2xl"></div>
            </div>
          </div>
        </div>
      }
    >
      <SearchPageContent />
    </Suspense>
  );
}
