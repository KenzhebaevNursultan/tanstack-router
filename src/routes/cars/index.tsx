import { CarsPage } from "@/routesOld/CarsR/routes";
import { baseUrl } from "@/shared/constants";
import { createFileRoute } from "@tanstack/react-router";

export type CarsSearch = {
  carName?: string[];
  sortBy?: "-price" | "price" | "none";
};

export const Route = createFileRoute("/cars/")({
  validateSearch: (search: Record<string, unknown>): CarsSearch => ({
    carName: Array.isArray(search.carName) ? search.carName : undefined,
    sortBy: ["-price", "price", "none"].includes(search.sortBy as string)
      ? (search.sortBy as CarsSearch["sortBy"])
      : undefined,
  }),
  // error
  onError: ({ error }) => {
    console.error(error);
  },

  // loading state
  pendingComponent: () => <div>Loading....</div>,

  // pendingMS
  // pendingMinMS
  loaderDeps: ({ search }: { search: CarsSearch }) => search,

  loader: async ({ deps }: { deps: CarsSearch }) => {
    const params = new URLSearchParams();

    if (deps.carName && deps.carName.length > 0) {
      deps.carName.forEach((car) => {
        params.append("carName[]", car);
      });
    }

    if (deps.sortBy && deps.sortBy !== "none") {
      params.append("sortBy", deps.sortBy);
    }

    const queryString = params.toString();
    const url = queryString ? `${baseUrl}?${queryString}` : baseUrl;

    const delay = (ms: number) =>
      new Promise<string[]>((resolve) => {
        setTimeout(() => {
          resolve(["Lambo", "Audi", "BMW"]);
        }, ms);
      });

    const res = await fetch(url);
    const cars = await res.json();

    delay(3000);

    return { cars, carNamesPromise: delay(3000) };
  },

  component: CarsPage,
});
