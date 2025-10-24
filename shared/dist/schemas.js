import { z } from "zod";
export const bookingIdSchema = z.string().uuid();
export const bookingCreateSchema = z.object({
    customerName: z.string().min(1),
    customerEmail: z.string().email(),
    eventDate: z.string().refine((v) => !Number.isNaN(Date.parse(v)), {
        message: "Invalid date format",
    }),
    venue: z.string().min(1),
    attendees: z.number().int().min(1),
    notes: z.string().optional(),
});
export const bookingUpdateSchema = bookingCreateSchema.partial();
export const bookingSchema = bookingCreateSchema.extend({
    id: bookingIdSchema,
    createdAt: z.string(),
    updatedAt: z.string(),
});
//# sourceMappingURL=schemas.js.map