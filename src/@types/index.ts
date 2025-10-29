import type { ReactNode } from "react";

export interface User {
  fullName: string;
  email: string;
  password: string;
  timestamp: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (userData: AuthResponse) => void;
  logout: () => void;
}

export interface AppRouterProps {
  isAllowed: boolean;
}

export interface AuthResponse {
  token: string;
  data: User;
}

export interface AuthContexProps {
  children: ReactNode;
}

export interface UseFetchProps<T, B = undefined> {
  url: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: B;
  headers?: HeadersInit;
  deps?: any[];
}

export type CarSortTypes = "price" | "-price" | "none";

export interface CarFilterParams {
  carNames: string[];
  sortOrder: CarSortTypes;
}

export interface CarsFilterBarProps {
  uniqueCars: string[];
  selectedCars: string[];
  sortOrder: CarSortTypes;
  onCarToggle: (car: string) => void;
  onSortChange: (order: CarSortTypes) => void;
  onReset: () => void;
}
