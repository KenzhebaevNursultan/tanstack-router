import CarLayout from "@/app/Layouts/CarLayout";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/cars")({
  beforeLoad: ({ context, location }) => {
    if (!context.isAllowed) {
      throw redirect({
        to: "/auth",
        search: {
          redirect: location.href,
        },
      });
    }
  },
  component: CarLayout,
});
