import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Label } from "@radix-ui/react-label";
import type { CarsSrotProps } from "../types";
import { Checkbox } from "@/shared/ui/checkbox";

function PriceSort({ sortOrder, onSortChange }: CarsSrotProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Sort by Price</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-3 grid-rows-1 items-center justify-center">
        <div className="flex items-center gap-1.5">
          <Checkbox
            id="sort-none"
            checked={sortOrder === "none"}
            onCheckedChange={() => onSortChange("none")}
          />
          <Label
            htmlFor="sort-none"
            className="text-sm font-normal cursor-pointer"
          >
            No sorting
          </Label>
        </div>

        <div className="flex items-center gap-1.5">
          <Checkbox
            id="sort-asc"
            checked={sortOrder === "-price"}
            onCheckedChange={() => onSortChange("-price")}
          />
          <Label
            htmlFor="sort-asc"
            className="text-sm font-normal cursor-pointer"
          >
            Price: Low to High
          </Label>
        </div>

        <div className="flex items-center gap-1.5">
          <Checkbox
            id="sort-desc"
            checked={sortOrder === "price"}
            onCheckedChange={() => onSortChange("price")}
          />
          <Label
            htmlFor="sort-desc"
            className="text-sm font-normal cursor-pointer"
          >
            Price: High to Low
          </Label>
        </div>
      </CardContent>
    </Card>
  );
}

export default PriceSort;
