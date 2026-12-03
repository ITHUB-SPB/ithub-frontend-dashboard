import { useState } from "react";
import { ArrowUpDown, Pencil, Trash2 } from "lucide-react";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { toast } from "#/components/ui/toast";
import * as table from "../components/ui/table";
import CreateBookingDialog from "#/components/create-booking-dialog";
import EditBookingDialog from "#/components/edit-booking-dialog";
import DeleteBookingDialog from "#/components/delete-booking-dialog";
import { type CreateBookingData } from "#/schema";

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
    bookingTime: string;
};

const initialData: Entry[] = [
    {
        id: 1,
        phone: "+79991110022",
        birthDate: "21.06.2000",
        bookingDate: "21.11.2026",
        bookingTime: "12:00",
    },
    {
        id: 2,
        phone: "+79050000011",
        birthDate: "11.04.2003",
        bookingDate: "26.11.2026",
        bookingTime: "13:30",
    },
    {
        id: 3,
        phone: "+79121110000",
        birthDate: "14.01.2001",
        bookingDate: "29.11.2026",
        bookingTime: "15:00",
    },
    {
        id: 4,
        phone: "+79889290033",
        birthDate: "14.01.2001",
        bookingDate: "29.10.2026",
        bookingTime: "16:00",
    },
    {
        id: 5,
        phone: "+78887776633",
        birthDate: "14.01.2001",
        bookingDate: "01.01.2026",
        bookingTime: "17:30",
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

export default function TanstackTable() {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [search, setSearch] = useState("");
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [bookingDateFilter, setBookingDateFilter] = useState("");
    const [data, setData] = useState<Entry[]>(initialData);
    const [editingBooking, setEditingBooking] = useState<Entry | null>(null);
    const [deletingBooking, setDeletingBooking] = useState<Entry | null>(null);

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
                const [day, month, year] = entry.bookingDate
                    .split(".")
                    .map(Number);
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
        columnHelper.accessor("bookingTime", {
            header: "Booking Time",
        }),

        columnHelper.display({
            id: "actions",
            header: "Actions",
            cell: ({ row }) => (
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setEditingBooking(row.original)}
                        aria-label="Редактировать запись"
                    >
                        <Pencil className="h-4 w-4" />
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setDeletingBooking(row.original)}
                        aria-label="Удалить запись"
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            ),
        }),
    ]);

    const filteredData = data.filter((entry) =>
        entry.phone.toLowerCase().includes(search.toLowerCase()),
    );

    const handleCreate = (booking: CreateBookingData) => {
        const formatDate = (date: string) => {
            const [year, month, day] = date.split("-");
            return `${day}.${month}.${year}`;
        };

        setData((prev) => [
            ...prev,
            {
                id: Math.max(0, ...prev.map((entry) => entry.id)) + 1,
                phone: booking.phone,
                birthDate: formatDate(booking.birthDate),
                bookingDate: formatDate(booking.bookingDate),
                bookingTime: booking.bookingTime,
            },
        ]);

        toast.add({
            title: "Запись успешно добавлена",
            type: "success",
        });
    };

    const formatDate = (date: string) => {
        const [year, month, day] = date.split("-");
        return `${day}.${month}.${year}`;
    };

    const handleEdit = (booking: CreateBookingData) => {
        if (!editingBooking) return;

        setData((prev) =>
            prev.map((entry) =>
                entry.id === editingBooking.id
                    ? {
                          ...entry,
                          phone: booking.phone,
                          birthDate: formatDate(booking.birthDate),
                          bookingDate: formatDate(booking.bookingDate),
                          bookingTime: booking.bookingTime,
                      }
                    : entry,
            ),
        );

        toast.add({
            title: "Запись успешно обновлена",
            type: "success",
        });
    };

    const handleDelete = () => {
        if (!deletingBooking) return;

        setData((prev) =>
            prev.filter((entry) => entry.id !== deletingBooking.id),
        );

        setDeletingBooking(null);

        toast.add({
            title: "Запись успешно удалена",
            type: "success",
        });
    };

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
            {editingBooking && (
                <EditBookingDialog
                    key={editingBooking.id}
                    booking={editingBooking}
                    onSave={handleEdit}
                    onClose={() => setEditingBooking(null)}
                />
            )}

            {deletingBooking && (
                <DeleteBookingDialog
                    booking={deletingBooking}
                    onConfirm={handleDelete}
                    onClose={() => setDeletingBooking(null)}
                />
            )}

            <section className="flex flex-col gap-2 w-1/2">
                <CreateBookingDialog onCreate={handleCreate} />

                <Input
                    type="text"
                    placeholder="Поиск по номеру телефона..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <Input
                    type="date"
                    placeholder="Фильтрация по дате записи..."
                    value={bookingDateFilter}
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
            </section>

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
