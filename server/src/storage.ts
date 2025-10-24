import { randomUUID } from "crypto";
import {
  Booking,
  BookingCreateInput,
  BookingId,
  BookingUpdateInput,
} from "@eventbooker/shared";

export interface Storage {
  list(): Promise<Booking[]>;
  getById(id: BookingId): Promise<Booking | null>;
  create(input: BookingCreateInput): Promise<Booking>;
  update(id: BookingId, input: BookingUpdateInput): Promise<Booking | null>;
  delete(id: BookingId): Promise<boolean>; // true if existed
}

export class InMemoryStorage implements Storage {
  private items: Map<string, Booking> = new Map();

  async list(): Promise<Booking[]> {
    return Array.from(this.items.values()).sort((a, b) =>
      a.createdAt.localeCompare(b.createdAt)
    );
  }

  async getById(id: BookingId): Promise<Booking | null> {
    return this.items.get(id) ?? null;
  }

  async create(input: BookingCreateInput): Promise<Booking> {
    const now = new Date().toISOString();
    const booking: Booking = {
      id: randomUUID(),
      createdAt: now,
      updatedAt: now,
      ...input,
    };
    this.items.set(booking.id, booking);
    return booking;
  }

  async update(
    id: BookingId,
    input: BookingUpdateInput
  ): Promise<Booking | null> {
    const existing = this.items.get(id);
    if (!existing) return null;
    const updated: Booking = {
      ...existing,
      ...input,
      updatedAt: new Date().toISOString(),
    };
    this.items.set(id, updated);
    return updated;
  }

  async delete(id: BookingId): Promise<boolean> {
    return this.items.delete(id);
  }
}
