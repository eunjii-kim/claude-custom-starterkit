import type { Table } from "@tanstack/react-table";
import { Input } from "@/components/ui/input";

type DataTableToolbarProps<TData> = {
  table: Table<TData>;
  searchColumnId?: string;
  searchPlaceholder?: string;
};

export function DataTableToolbar<TData>({
  table,
  searchColumnId,
  searchPlaceholder = "검색...",
}: DataTableToolbarProps<TData>) {
  const column = searchColumnId ? table.getColumn(searchColumnId) : undefined;

  if (!column) return null;

  return (
    <Input
      placeholder={searchPlaceholder}
      value={(column.getFilterValue() as string) ?? ""}
      onChange={(event) => column.setFilterValue(event.target.value)}
      className="max-w-sm"
    />
  );
}
