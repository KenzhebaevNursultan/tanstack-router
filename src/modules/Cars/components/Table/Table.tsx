import { Table, TableBody, TableCell, TableRow } from "@/shared/ui/table";
import type { CarsTableProps } from "../../types";
import TableSkeleton from "./TableSkeleton";
import CarsTableRow from "./TableRow";
import CarTableHeader from "./TableHeader";

export function CarsTable({ data, onDelete, isLoading }: CarsTableProps) {
  const hasData = data.length > 0;

  const renderRows = data.map((car, index) => (
    <CarsTableRow key={car.id} car={car} index={index} onDelete={onDelete} />
  ));

  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <Table>
        <CarTableHeader />
        <TableBody>
          {isLoading && <TableSkeleton />}

          {!isLoading && hasData && renderRows}

          {!isLoading && !hasData && (
            <TableRow>
              <TableCell colSpan={6} className="text-center py-6 text-gray-500">
                Нет данных
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
