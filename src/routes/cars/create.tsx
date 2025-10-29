import { CreateCarPage } from "@/routesOld/CarsR/routes";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/cars/create")({
  component: CreateCarPage,
});
