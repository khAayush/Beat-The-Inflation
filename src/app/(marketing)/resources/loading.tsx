import { Skeleton } from "@/components/ui/skeleton";

export default function ResourcesLoading() {
  return (
    <div className="space-y-12 pb-20">
      <div className="bg-navy-deep">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Skeleton className="h-4 w-40 bg-navy" />
          <Skeleton className="mt-6 h-10 w-96 max-w-full bg-navy" />
          <Skeleton className="mt-4 h-5 w-full max-w-xl bg-navy" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-9 w-28 rounded-full" />
          ))}
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-border bg-surface p-6">
              <Skeleton className="h-5 w-24 rounded-full" />
              <Skeleton className="mt-4 h-6 w-full" />
              <Skeleton className="mt-2 h-6 w-3/4" />
              <Skeleton className="mt-4 h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-5/6" />
              <Skeleton className="mt-6 h-4 w-32" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
