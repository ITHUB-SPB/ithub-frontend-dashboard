import { useState } from "react";
import { useForm } from "@tanstack/react-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { createBookingSchema, type CreateBookingData } from "@/schema";

type BookingEntry = {
    id: number;
    phone: string;
    birthDate: string;
    bookingDate: string;
    bookingTime: string;
};

type EditBookingDialogProps = {
    booking: BookingEntry;
    onSave: (booking: CreateBookingData) => void;
    onClose: () => void;
};

const toIsoDate = (date: string) => {
    const [day, month, year] = date.split(".");
    return `${year}-${month}-${day}`;
};

export default function EditBookingDialog({
    booking,
    onSave,
    onClose,
}: EditBookingDialogProps) {
    const [errors, setErrors] = useState<Record<string, string>>({});

    const defaultValues: CreateBookingData = {
        phone: booking.phone,
        agreement: true,
        birthDate: toIsoDate(booking.birthDate),
        bookingDate: toIsoDate(booking.bookingDate),
        bookingTime: booking.bookingTime,
    };

    const form = useForm({
        defaultValues,

        onSubmit: async ({ value }) => {
            const result = createBookingSchema.safeParse(value);

            if (!result.success) {
                setErrors(
                    Object.fromEntries(
                        result.error.issues.map((issue) => [
                            String(issue.path[0]),
                            issue.message,
                        ]),
                    ),
                );
                return;
            }

            onSave(result.data);
            onClose();
        },
    });

    const clearError = (name: string) => {
        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    return (
        <Dialog
            open={true}
            onOpenChange={(open) => {
                if (!open) onClose();
            }}
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Редактирование записи</DialogTitle>
                    <DialogDescription>
                        Измените необходимые данные и сохраните запись.
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-4">
                    <form.Field name="phone">
                        {(field) => (
                            <div className="flex flex-col gap-1">
                                <label htmlFor={field.name}>
                                    Номер телефона
                                </label>
                                <Input
                                    id={field.name}
                                    placeholder="+79991112233"
                                    value={field.state.value}
                                    onChange={(e) => {
                                        field.handleChange(e.target.value);
                                        clearError("phone");
                                    }}
                                    aria-invalid={!!errors.phone}
                                />
                                {errors.phone && (
                                    <p className="text-sm text-destructive">
                                        {errors.phone}
                                    </p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field name="birthDate">
                        {(field) => (
                            <div className="flex flex-col gap-1">
                                <label htmlFor={field.name}>
                                    Дата рождения
                                </label>
                                <Input
                                    id={field.name}
                                    type="date"
                                    value={field.state.value}
                                    onChange={(e) => {
                                        field.handleChange(e.target.value);
                                        clearError("birthDate");
                                    }}
                                    aria-invalid={!!errors.birthDate}
                                />
                                {errors.birthDate && (
                                    <p className="text-sm text-destructive">
                                        {errors.birthDate}
                                    </p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field name="bookingDate">
                        {(field) => (
                            <div className="flex flex-col gap-1">
                                <label htmlFor={field.name}>
                                    Дата бронирования
                                </label>
                                <Input
                                    id={field.name}
                                    type="date"
                                    value={field.state.value}
                                    onChange={(e) => {
                                        field.handleChange(e.target.value);
                                        clearError("bookingDate");
                                    }}
                                    aria-invalid={!!errors.bookingDate}
                                />
                                {errors.bookingDate && (
                                    <p className="text-sm text-destructive">
                                        {errors.bookingDate}
                                    </p>
                                )}
                            </div>
                        )}
                    </form.Field>

                    <form.Field name="bookingTime">
                        {(field) => (
                            <div className="flex flex-col gap-1">
                                <label htmlFor={field.name}>
                                    Время бронирования
                                </label>
                                <Input
                                    id={field.name}
                                    type="time"
                                    value={field.state.value}
                                    onChange={(e) => {
                                        field.handleChange(e.target.value);
                                        clearError("bookingTime");
                                    }}
                                    aria-invalid={!!errors.bookingTime}
                                />
                                {errors.bookingTime && (
                                    <p className="text-sm text-destructive">
                                        {errors.bookingTime}
                                    </p>
                                )}
                            </div>
                        )}
                    </form.Field>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>
                        Отмена
                    </Button>
                    <Button onClick={() => form.handleSubmit()}>
                        Сохранить изменения
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
