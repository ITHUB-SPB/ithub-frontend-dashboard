import * as z from "zod";

export const createBookingSchema = z.object({
    phone: z
        .string("Заполните поле")
        .nonempty("Поле не может быть пустым")
        .regex(/^\+7\d{10}$/, {
            error: "Используйте формат +7хххххххххх",
        }),

    agreement: z.boolean().optional().default(true),

    birthDate: z.iso
        .date("Выберите дату рождения")
        .refine((value) => value <= new Date().toISOString().slice(0, 10), {
            error: "Дата рождения не может быть в будущем",
        }),

    bookingDate: z.iso.date("Выберите день"),
    bookingTime: z.iso.time("Выберите время"),
});

export const createBookingStepFirstSchema = createBookingSchema.pick({
    phone: true,
    birthDate: true,
});

export const createBookingStepSecondSchema = createBookingSchema.pick({
    bookingDate: true,
    bookingTime: true,
});

export type CreateBookingData = z.infer<typeof createBookingSchema>;
