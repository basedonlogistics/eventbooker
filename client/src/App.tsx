import React, { useEffect, useMemo, useState } from "react";

interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  eventDate: string;
  venue: string;
  attendees: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

const emptyForm = {
  customerName: "",
  customerEmail: "",
  eventDate: "",
  venue: "",
  attendees: 1,
  notes: "",
};

export function App() {
  const [items, setItems] = useState<Booking[]>([]);
  const [form, setForm] = useState<typeof emptyForm>(emptyForm);
  const [loading, setLoading] = useState(false);

  const sorted = useMemo(
    () => [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [items]
  );

  async function fetchBookings() {
    setLoading(true);
    const res = await fetch("/api/bookings");
    const data = await res.json();
    setItems(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchBookings();
  }, []);

  async function createBooking(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, attendees: Number(form.attendees) }),
    });
    if (res.ok) {
      setForm(emptyForm);
      fetchBookings();
    }
  }

  async function deleteBooking(id: string) {
    const res = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
    if (res.status === 204) fetchBookings();
  }

  return (
    <div style={{ maxWidth: 900, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>EventBooker</h1>
      <p>Simple demo client for bookings API.</p>

      <form onSubmit={createBooking} style={{ display: "grid", gap: 8 }}>
        <input
          placeholder="Customer name"
          value={form.customerName}
          onChange={(e) => setForm({ ...form, customerName: e.target.value })}
          required
        />
        <input
          placeholder="Customer email"
          type="email"
          value={form.customerEmail}
          onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
          required
        />
        <input
          placeholder="Event date"
          type="date"
          value={form.eventDate}
          onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
          required
        />
        <input
          placeholder="Venue"
          value={form.venue}
          onChange={(e) => setForm({ ...form, venue: e.target.value })}
          required
        />
        <input
          placeholder="Attendees"
          type="number"
          min={1}
          value={form.attendees}
          onChange={(e) => setForm({ ...form, attendees: Number(e.target.value) })}
          required
        />
        <textarea
          placeholder="Notes (optional)"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
        />
        <button type="submit">Create booking</button>
      </form>

      <hr style={{ margin: "1rem 0" }} />

      <button onClick={fetchBookings} disabled={loading}>
        {loading ? "Loading..." : "Refresh"}
      </button>

      <ul>
        {sorted.map((b) => (
          <li key={b.id} style={{ margin: "0.5rem 0" }}>
            <strong>{b.customerName}</strong> — {b.eventDate} — {b.venue} — {b.attendees} attendees
            <button style={{ marginLeft: 8 }} onClick={() => deleteBooking(b.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
