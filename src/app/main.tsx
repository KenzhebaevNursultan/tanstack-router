import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./app";
import { AuthProvider } from "./Providers/AuthProvider";
import { Toaster } from "@/shared/ui/sonner";
import { createRouter } from "@tanstack/react-router";
import type { User } from "@/@types";
import { routeTree } from "@/routeTree.gen";

export interface RouterContext {
  isAllowed: boolean;
  logout: () => void;
  user: User | null;
}

export const router = createRouter({
  routeTree,
  context: { isAllowed: false, logout: () => {}, user: null },
});

createRoot(document.getElementById("root")!).render(
  <AuthProvider>
    <App />
    <Toaster />
  </AuthProvider>
);
