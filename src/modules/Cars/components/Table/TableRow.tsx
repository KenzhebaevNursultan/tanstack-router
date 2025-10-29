import { TableCell, TableRow } from "@/shared/ui/table";
import { Edit, Trash2 } from "lucide-react";
import type { CarsTableRowProps } from "../../types";
import type { FC } from "react";
import { Button } from "@/shared/ui/button";
import { Link } from "@tanstack/react-router";

const CarsTableRow: FC<CarsTableRowProps> = ({ car, index, onDelete }) => {
  return (
    <TableRow>
      <TableCell className="text-center">{index + 1}</TableCell>
      <TableCell>{car.carName}</TableCell>
      <TableCell>$ {car.price}</TableCell>
      <TableCell>{car.year}</TableCell>
      <TableCell>{car.country}</TableCell>
      <TableCell className="text-right space-x-2 flex items-center justify-end">
        <Link
          to="/cars/edit/$id"
          params={{ id: car.id.toString() }}
          preload="intent"
          preloadDelay={50}
          className="flex items-center justify-center hover:bg-blue-50"
          // defaultPreloadDelay={1000}
        >
          <Edit className="h-4 w-4 text-blue-500" />
        </Link>

        <Button
          size="sm"
          variant="outline"
          onClick={() => onDelete(car)}
          className="hover:bg-red-50"
        >
          <Trash2 className="h-4 w-4 text-red-500" />
        </Button>
      </TableCell>
    </TableRow>
  );
};

export default CarsTableRow;
