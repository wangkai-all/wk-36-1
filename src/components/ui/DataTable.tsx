import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ColumnDef<T> {
  key: string;
  header: string | ReactNode;
  accessor?: keyof T | ((row: T) => unknown);
  cell?: (row: T, index: number) => ReactNode;
  width?: string;
  align?: "left" | "center" | "right";
  sortable?: boolean;
}

interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  rowKey?: keyof T | ((row: T) => string);
  loading?: boolean;
  emptyText?: string;
  striped?: boolean;
  hoverable?: boolean;
  bordered?: boolean;
  pageSize?: number;
  showPagination?: boolean;
  className?: string;
  onRowClick?: (row: T, index: number) => void;
}

function defaultGetRowKey<T>(row: T, index: number, rowKey?: keyof T | ((row: T) => string)): string {
  if (rowKey) {
    if (typeof rowKey === "function") return rowKey(row);
    const val = row[rowKey];
    return val !== undefined && val !== null ? String(val) : String(index);
  }
  return String(index);
}

function getCellValue<T>(row: T, col: ColumnDef<T>): unknown {
  if (col.accessor) {
    if (typeof col.accessor === "function") return col.accessor(row);
    return row[col.accessor];
  }
  return undefined;
}

export default function DataTable<T>({
  columns,
  data,
  rowKey,
  loading = false,
  emptyText = "暂无数据",
  striped = true,
  hoverable = true,
  bordered = false,
  pageSize,
  showPagination = false,
  className,
  onRowClick,
}: DataTableProps<T>) {
  const displayData = pageSize ? data.slice(0, pageSize) : data;
  const totalPages = pageSize ? Math.ceil(data.length / pageSize) : 1;
  const currentPage = 1;

  const alignClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <div className={cn("overflow-hidden rounded-xl bg-white shadow-sm", bordered && "border border-slate-200", className)}>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {columns.map((col, colIndex) => (
                <th
                  key={col.key}
                  style={{ width: col.width }}
                  className={cn(
                    "px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600",
                    alignClasses[col.align || "left"],
                    colIndex === 0 ? "pl-6" : "",
                    colIndex === columns.length - 1 ? "pr-6" : "",
                    bordered && "border-x border-slate-200",
                    col.sortable && "cursor-pointer select-none hover:bg-slate-100"
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center gap-1",
                      col.align === "center" && "justify-center",
                      col.align === "right" && "justify-end"
                    )}
                  >
                    {col.header}
                    {col.sortable && (
                      <span className="text-slate-400">↕</span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              Array.from({ length: 5 }).map((_, idx) => (
                <tr key={`loading-${idx}`} className="animate-pulse">
                  {columns.map((_, colIdx) => (
                    <td
                      key={`loading-${idx}-${colIdx}`}
                      className="px-4 py-4"
                    >
                      <div className="h-4 rounded bg-slate-200" />
                    </td>
                  ))}
                </tr>
              ))
            ) : displayData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-16 text-center"
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-50">
                      <svg className="h-8 w-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                      </svg>
                    </div>
                    <p className="text-sm text-slate-500">{emptyText}</p>
                  </div>
                </td>
              </tr>
            ) : (
              displayData.map((row, index) => (
                <tr
                  key={defaultGetRowKey(row, index, rowKey)}
                  className={cn(
                    "transition-colors duration-150",
                    striped && index % 2 === 1 ? "bg-slate-50/50" : "bg-white",
                    hoverable && "hover:bg-blue-50/50",
                    onRowClick && "cursor-pointer",
                    bordered && "[&>td]:border-x [&>td]:border-slate-100"
                  )}
                  onClick={() => onRowClick?.(row, index)}
                >
                  {columns.map((col, colIndex) => (
                    <td
                      key={col.key}
                      style={{ width: col.width }}
                      className={cn(
                        "px-4 py-3.5 text-sm text-slate-700",
                        alignClasses[col.align || "left"],
                        colIndex === 0 && "pl-6",
                        colIndex === columns.length - 1 && "pr-6"
                      )}
                    >
                      {col.cell
                        ? col.cell(row, index)
                        : getCellValue(row, col) as ReactNode}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showPagination && totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/50 px-6 py-3">
          <div className="text-xs text-slate-500">
            共 <span className="font-semibold text-slate-700">{data.length}</span> 条记录
          </div>
          <div className="flex items-center gap-1">
            <button
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-40"
              disabled={currentPage === 1}
            >
              <ChevronsLeft className="h-4 w-4" />
            </button>
            <button
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-40"
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                className={cn(
                  "flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-sm font-medium transition-colors",
                  idx + 1 === currentPage
                    ? "bg-blue-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                )}
              >
                {idx + 1}
              </button>
            ))}
            <button
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-40"
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-40"
              disabled={currentPage === totalPages}
            >
              <ChevronsRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
