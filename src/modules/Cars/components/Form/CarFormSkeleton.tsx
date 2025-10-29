import { Skeleton } from "@/shared/ui/skeleton";

export default function CarFormSkeleton() {
  return (
    <div className="space-y-4 p-4 rounded-lg border bg-white shadow-sm max-w-md mx-auto mt-8">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full" />
        </div>
      ))}
      <Skeleton className="h-10 w-full mt-2" />
    </div>
  );
}
