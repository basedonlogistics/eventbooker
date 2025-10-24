import { randomUUID } from "crypto";
export class InMemoryStorage {
    constructor() {
        this.items = new Map();
    }
    async list() {
        return Array.from(this.items.values()).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    }
    async getById(id) {
        return this.items.get(id) ?? null;
    }
    async create(input) {
        const now = new Date().toISOString();
        const booking = {
            id: randomUUID(),
            createdAt: now,
            updatedAt: now,
            ...input,
        };
        this.items.set(booking.id, booking);
        return booking;
    }
    async update(id, input) {
        const existing = this.items.get(id);
        if (!existing)
            return null;
        const updated = {
            ...existing,
            ...input,
            updatedAt: new Date().toISOString(),
        };
        this.items.set(id, updated);
        return updated;
    }
    async delete(id) {
        return this.items.delete(id);
    }
}
