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

import {
    createBookingSchema,
    createBookingStepFirstSchema,
    type CreateBookingData,
} from "@/schema";

type CreateBookingDialogProps = {
    onCreate: (booking: CreateBookingData) => void;
};

const defaultValues: CreateBookingData = {
    phone: "",
    agreement: true,
    birthDate: "",
    bookingDate: "",
    bookingTime: "",
};

export default function CreateBookingDialog({
    onCreate,
}: CreateBookingDialogProps) {
    const [open, setOpen] = useState(false);
    const [step, setStep] = useState(0);
    const [errors, setErrors] = useState<Record<string, string>>({});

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

            onCreate(result.data);
            setOpen(false);
            form.reset();
            setStep(0);
            setErrors({});
        },
    });

    const handleNext = () => {
        const result = createBookingStepFirstSchema.safeParse(
            form.state.values,
        );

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

        setErrors({});
        setStep(1);
    };

    const handleOpenChange = (nextOpen: boolean) => {
        setOpen(nextOpen);

        if (nextOpen) {
            form.reset();
            setStep(0);
            setErrors({});
        }
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <Button onClick={() => handleOpenChange(true)}>
                Добавить запись
            </Button>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Добавление записи</DialogTitle>

                    <DialogDescription>
                        {step === 0
                            ? "Введите данные клиента."
                            : "Укажите дату и время бронирования."}
                    </DialogDescription>
                </DialogHeader>

                {step === 0 ? (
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
                                            setErrors((prev) => ({
                                                ...prev,
                                                phone: "",
                                            }));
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
                                            setErrors((prev) => ({
                                                ...prev,
                                                birthDate: "",
                                            }));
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
                    </div>
                ) : (
                    <div className="flex flex-col gap-4">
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
                                            setErrors((prev) => ({
                                                ...prev,
                                                bookingDate: "",
                                            }));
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
                                            setErrors((prev) => ({
                                                ...prev,
                                                bookingTime: "",
                                            }));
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
                )}

                <DialogFooter>
                    {step === 1 && (
                        <Button variant="outline" onClick={() => setStep(0)}>
                            Назад
                        </Button>
                    )}

                    {step === 0 ? (
                        <Button onClick={handleNext}>Далее</Button>
                    ) : (
                        <Button onClick={() => form.handleSubmit()}>
                            Добавить запись
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
