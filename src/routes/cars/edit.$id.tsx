import { EditCarPage } from "@/routesOld/CarsR/routes";
import { baseUrl } from "@/shared/constants";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/cars/edit/$id")({
  loader: async ({ params }) => {
    const res = await fetch(`${baseUrl}/${params.id}`);
    return res.json();
  },
  component: EditCarPage,
});
