import type { CarSortTypes } from "@/@types";
import type { Car } from "@/modules/Cars/types";

export interface CarNameFilterProps {
  selectedCars: string[];
  onCarToggle: (param: string) => void;
  uniqueCars: string[];
}

export interface CarsSrotProps {
  sortOrder: CarSortTypes;
  onSortChange: (param: CarSortTypes) => void;
}

export interface ButtonProps {
  onReset: () => void;
}

export interface CarFilterBar {
  data: Car[];
  onFilterChange: (filters: any) => void;
}
