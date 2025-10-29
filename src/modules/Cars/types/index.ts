export interface Car {
  id: number;
  carName: string;
  price: string;
  year: number;
  country: string;
}

export interface CarActions {
  onDelete: (car: Car) => void;
}

export interface CarsTableProps extends CarActions {
  data: Car[];
  isLoading?: boolean;
}

export interface CarsTableRowProps extends CarActions {
  car: Car;
  index: number;
}

export interface CarFormProps {
  initialData?: Car | null;
  onSubmit: (data: Omit<Car, "id">) => void;
  isSubmitting?: boolean;
}
