import { z } from "zod";
export declare const bookingIdSchema: z.ZodString;
export declare const bookingCreateSchema: z.ZodObject<{
    customerName: z.ZodString;
    customerEmail: z.ZodString;
    eventDate: z.ZodEffects<z.ZodString, string, string>;
    venue: z.ZodString;
    attendees: z.ZodNumber;
    notes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    customerName: string;
    customerEmail: string;
    eventDate: string;
    venue: string;
    attendees: number;
    notes?: string | undefined;
}, {
    customerName: string;
    customerEmail: string;
    eventDate: string;
    venue: string;
    attendees: number;
    notes?: string | undefined;
}>;
export declare const bookingUpdateSchema: z.ZodObject<{
    customerName: z.ZodOptional<z.ZodString>;
    customerEmail: z.ZodOptional<z.ZodString>;
    eventDate: z.ZodOptional<z.ZodEffects<z.ZodString, string, string>>;
    venue: z.ZodOptional<z.ZodString>;
    attendees: z.ZodOptional<z.ZodNumber>;
    notes: z.ZodOptional<z.ZodOptional<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    customerName?: string | undefined;
    customerEmail?: string | undefined;
    eventDate?: string | undefined;
    venue?: string | undefined;
    attendees?: number | undefined;
    notes?: string | undefined;
}, {
    customerName?: string | undefined;
    customerEmail?: string | undefined;
    eventDate?: string | undefined;
    venue?: string | undefined;
    attendees?: number | undefined;
    notes?: string | undefined;
}>;
export declare const bookingSchema: z.ZodObject<{
    customerName: z.ZodString;
    customerEmail: z.ZodString;
    eventDate: z.ZodEffects<z.ZodString, string, string>;
    venue: z.ZodString;
    attendees: z.ZodNumber;
    notes: z.ZodOptional<z.ZodString>;
} & {
    id: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    customerName: string;
    customerEmail: string;
    eventDate: string;
    venue: string;
    attendees: number;
    id: string;
    createdAt: string;
    updatedAt: string;
    notes?: string | undefined;
}, {
    customerName: string;
    customerEmail: string;
    eventDate: string;
    venue: string;
    attendees: number;
    id: string;
    createdAt: string;
    updatedAt: string;
    notes?: string | undefined;
}>;
export type BookingId = z.infer<typeof bookingIdSchema>;
export type BookingCreateInput = z.infer<typeof bookingCreateSchema>;
export type BookingUpdateInput = z.infer<typeof bookingUpdateSchema>;
export type Booking = z.infer<typeof bookingSchema>;
//# sourceMappingURL=schemas.d.ts.map