// App.tsx
import { RouterProvider } from "@tanstack/react-router";
import { useAuth } from "./Providers/AuthContext";
import { router } from "./main";
import { useEffect } from "react";
function App() {
  const { isAuthenticated, logout, user } = useAuth();

  // ...............
  useEffect(() => {
    // router.navigate({ to: "/auth" }) //вручную
    router.invalidate(); // Или перезапустить проверки
  }, [isAuthenticated]);

  return (
    <RouterProvider
      router={router}
      context={{ isAllowed: isAuthenticated, logout: logout, user: user }}
    />
  );
}

export default App;
