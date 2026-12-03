import { useState } from "react";
import { useForm } from "@tanstack/react-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
    FieldGroup,
    Field,
    FieldLabel,
    FieldDescription,
} from "@/components/ui/field";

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
                    <FieldGroup>
                        <form.Field name="phone">
                            {(field) => (
                                <Field data-invalid={!!errors.phone}>
                                    <FieldLabel htmlFor={field.name}>
                                        Номер телефона
                                    </FieldLabel>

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
                                        <FieldDescription>
                                            {errors.phone}
                                        </FieldDescription>
                                    )}
                                </Field>
                            )}
                        </form.Field>

                        <form.Field name="birthDate">
                            {(field) => (
                                <Field data-invalid={!!errors.birthDate}>
                                    <FieldLabel htmlFor={field.name}>
                                        Дата рождения
                                    </FieldLabel>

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
                                        <FieldDescription>
                                            {errors.birthDate}
                                        </FieldDescription>
                                    )}
                                </Field>
                            )}
                        </form.Field>
                    </FieldGroup>
                ) : (
                    <FieldGroup>
                        <form.Field name="bookingDate">
                            {(field) => (
                                <Field data-invalid={!!errors.bookingDate}>
                                    <FieldLabel htmlFor={field.name}>
                                        Дата бронирования
                                    </FieldLabel>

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
                                        <FieldDescription>
                                            {errors.bookingDate}
                                        </FieldDescription>
                                    )}
                                </Field>
                            )}
                        </form.Field>

                        <form.Field name="bookingTime">
                            {(field) => (
                                <Field data-invalid={!!errors.bookingTime}>
                                    <FieldLabel htmlFor={field.name}>
                                        Время бронирования
                                    </FieldLabel>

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
                                        <FieldDescription>
                                            {errors.bookingTime}
                                        </FieldDescription>
                                    )}
                                </Field>
                            )}
                        </form.Field>
                    </FieldGroup>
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
