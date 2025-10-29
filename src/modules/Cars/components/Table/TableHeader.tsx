import { TableHead, TableHeader, TableRow } from "@/shared/ui/table";

function CarTableHeader() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead className="w-[50px] text-center">#</TableHead>
        <TableHead>Модель</TableHead>
        <TableHead>Цена</TableHead>
        <TableHead>Год</TableHead>
        <TableHead>Страна</TableHead>
        <TableHead className="text-right">Действия</TableHead>
      </TableRow>
    </TableHeader>
  );
}

export default CarTableHeader;
