import type { CarsFilterBarProps } from "@/@types";
import CarNamesFilter from "./ui/CarNameFilter";
import PriceSort from "./ui/CarsSort";
import ResetButton from "./ui/ResetButtont";
import { Button } from "@/shared/ui/button";
import { useRouter } from "@tanstack/react-router";

export default function CarsFilterBar({
  uniqueCars,
  selectedCars,
  sortOrder,
  onCarToggle,
  onSortChange,
  onReset,
}: CarsFilterBarProps) {
  const router = useRouter();

  return (
    <div className="space-y-4 mb-4">
      <CarNamesFilter
        uniqueCars={uniqueCars}
        selectedCars={selectedCars}
        onCarToggle={onCarToggle}
      />

      <PriceSort sortOrder={sortOrder} onSortChange={onSortChange} />

      <div className="flex justify-between">
        <ResetButton onReset={onReset} />
        <Button onClick={() => router.navigate({ to: "/cars/create" })}>
          Создать
        </Button>
      </div>
    </div>
  );
}
