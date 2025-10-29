import { Navigate } from "@tanstack/react-router";

interface ProtectedRouteProps {
  isAllowed: boolean;
  redirectTo: string;
  children: React.ReactNode;
}

export const ProtectedRoute = ({
  isAllowed,
  children,
  redirectTo,
}: ProtectedRouteProps) => {
  if (!isAllowed) {
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
};
