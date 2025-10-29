import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import type { CarNameFilterProps } from "../types";
import { Label } from "@/shared/ui/label";
import { Checkbox } from "@/shared/ui/checkbox";

function CarNamesFilter({
  uniqueCars,
  selectedCars,
  onCarToggle,
}: CarNameFilterProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Car Brands</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-flow-col grid-rows-2 gap-4 items-center flex-wrap">
        {uniqueCars.map((car) => (
          <div key={car} className="flex items-center gap-2">
            <Checkbox
              id={`car-${car}`}
              // checked={selectedCars.includes(car)}
              onCheckedChange={() => onCarToggle(car)}
            />
            <Label
              htmlFor={`car-${car}`}
              className="text-sm font-normal cursor-pointer"
            >
              {car}
            </Label>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default CarNamesFilter;
