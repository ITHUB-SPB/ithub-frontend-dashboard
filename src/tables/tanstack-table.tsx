import { useState } from "react";
import { ArrowUpDown } from "lucide-react";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import * as table from "../components/ui/table";

import {
    tableFeatures,
    createSortedRowModel,
    rowSortingFeature,
    sortFn_datetime,
    sortFn_alphanumeric,
    createColumnHelper,
    useTable,
    columnFilteringFeature,
    createFilteredRowModel,
    filterFn_inDateRange,
    type SortingState,
    type ColumnFiltersState,
} from "@tanstack/react-table";

type Entry = {
    id: number;
    phone: string;
    birthDate: string;
    bookingDate: string;
};

const data: Entry[] = [
    {
        id: 1,
        phone: "+79991110022",
        birthDate: "21.06.2000",
        bookingDate: "21.11.2026",
    },
    {
        id: 2,
        phone: "+79050000011",
        birthDate: "11.04.2003",
        bookingDate: "26.11.2026",
    },
    {
        id: 3,
        phone: "+79121110000",
        birthDate: "14.01.2001",
        bookingDate: "29.11.2026",
    },
    {
        id: 4,
        phone: "+79889290033",
        birthDate: "14.01.2001",
        bookingDate: "29.10.2026",
    },
    {
        id: 5,
        phone: "+78887776633",
        birthDate: "14.01.2001",
        bookingDate: "01.01.2026",
    },
];

const features = tableFeatures({
    rowSortingFeature,
    columnFilteringFeature, // тогл апи фильтрации
    sortedRowModel: createSortedRowModel(),
    filteredRowModel: createFilteredRowModel(), // получает отфильтрованные строки
    sortFns: { alphanumeric: sortFn_alphanumeric, datetime: sortFn_datetime },
    filterFns: { inDateRange: filterFn_inDateRange }, // inDateRange - функция фильтрации по дате
});

const columnHelper = createColumnHelper<typeof features, Entry>();

// interface DataTableProps<TData extends RowData> {
//     columns: ColumnDef<typeof features, TData>[]
//     data: TData[]
// }

const columns = columnHelper.columns([
    columnHelper.accessor("phone", {
        header: ({ column }) => (
            <Button
                onClick={() =>
                    column.toggleSorting(column.getIsSorted() === "asc")
                }
            >
                Phone
                <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
        ),
    }),
    columnHelper.accessor("birthDate", { header: "Birth Date" }),
    columnHelper.accessor(
        (entry) => {
            const [day, month, year] = entry.bookingDate.split(".").map(Number);
            return new Date(year, month - 1, day);
        },
        {
            id: "bookingDate",
            sortFn: "datetime",
            filterFn: "inDateRange",
            header: ({ column }) => (
                <Button
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Booking Date
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => row.original.bookingDate,
        },
    ),
]);

export default function TanstackTable() {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [search, setSearch] = useState("");
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [bookingDateFilter, setBookingDateFilter] = useState("");

    const filteredData = data.filter((entry) =>
        entry.phone.toLowerCase().includes(search.toLowerCase()),
    );

    const tableHelper = useTable({
        features,
        data: filteredData,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        state: {
            sorting,
            columnFilters,
        },
    });

    return (
        <>
            <Input
                type="text"
                placeholder="Поиск по номеру телефона..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-1/2 mr-2"
            />

            <Input
                type="date"
                placeholder="Фильтрация по дате записи..."
                value={bookingDateFilter}
                className="w-1/2"
                onChange={(e) => {
                    const value = e.target.value;

                    setBookingDateFilter(value);

                    if (!value) {
                        setColumnFilters([]);
                        return;
                    }

                    const [year, month, day] = value.split("-").map(Number);
                    const date = new Date(year, month - 1, day);

                    setColumnFilters([
                        {
                            id: "bookingDate",
                            value: [date, date],
                        },
                    ]);
                }}
            />

            <table.Table className="w-1/2">
                <table.TableHeader>
                    {tableHelper.getHeaderGroups().map((headerGroup) => (
                        <table.TableRow key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <table.TableHead key={header.id}>
                                    {header.isPlaceholder ? null : (
                                        <tableHelper.FlexRender
                                            header={header}
                                        />
                                    )}
                                </table.TableHead>
                            ))}
                        </table.TableRow>
                    ))}
                </table.TableHeader>

                <table.TableBody>
                    {tableHelper.getRowModel().rows.map((row) => (
                        <table.TableRow key={row.id}>
                            {row.getAllCells().map((cell) => (
                                <table.TableCell key={cell.id}>
                                    <tableHelper.FlexRender cell={cell} />
                                </table.TableCell>
                            ))}
                        </table.TableRow>
                    ))}
                </table.TableBody>
            </table.Table>
        </>
    );
}
