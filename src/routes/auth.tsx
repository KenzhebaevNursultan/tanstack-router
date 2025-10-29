import { Auth } from "@/routesOld/Auth";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({
    redirect: typeof search.redirect === "string" ? search.redirect : undefined,
  }),

  beforeLoad: ({ context, search }) => {
    if (context.isAllowed) {
      if (search.redirect) {
        throw redirect({
          href: search.redirect,
        });
      }

      throw redirect({
        to: "/cars",
        search: {},
      });
    }
  },
  component: Auth,
});
