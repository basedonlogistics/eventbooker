import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from "react";
const emptyForm = {
    customerName: "",
    customerEmail: "",
    eventDate: "",
    venue: "",
    attendees: 1,
    notes: "",
};
export function App() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [loading, setLoading] = useState(false);
    const sorted = useMemo(() => [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt)), [items]);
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
    async function createBooking(e) {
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
    async function deleteBooking(id) {
        const res = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
        if (res.status === 204)
            fetchBookings();
    }
    return (_jsxs("div", { style: { maxWidth: 900, margin: "2rem auto", padding: "0 1rem" }, children: [_jsx("h1", { children: "EventBooker" }), _jsx("p", { children: "Simple demo client for bookings API." }), _jsxs("form", { onSubmit: createBooking, style: { display: "grid", gap: 8 }, children: [_jsx("input", { placeholder: "Customer name", value: form.customerName, onChange: (e) => setForm({ ...form, customerName: e.target.value }), required: true }), _jsx("input", { placeholder: "Customer email", type: "email", value: form.customerEmail, onChange: (e) => setForm({ ...form, customerEmail: e.target.value }), required: true }), _jsx("input", { placeholder: "Event date", type: "date", value: form.eventDate, onChange: (e) => setForm({ ...form, eventDate: e.target.value }), required: true }), _jsx("input", { placeholder: "Venue", value: form.venue, onChange: (e) => setForm({ ...form, venue: e.target.value }), required: true }), _jsx("input", { placeholder: "Attendees", type: "number", min: 1, value: form.attendees, onChange: (e) => setForm({ ...form, attendees: Number(e.target.value) }), required: true }), _jsx("textarea", { placeholder: "Notes (optional)", value: form.notes, onChange: (e) => setForm({ ...form, notes: e.target.value }) }), _jsx("button", { type: "submit", children: "Create booking" })] }), _jsx("hr", { style: { margin: "1rem 0" } }), _jsx("button", { onClick: fetchBookings, disabled: loading, children: loading ? "Loading..." : "Refresh" }), _jsx("ul", { children: sorted.map((b) => (_jsxs("li", { style: { margin: "0.5rem 0" }, children: [_jsx("strong", { children: b.customerName }), " \u2014 ", b.eventDate, " \u2014 ", b.venue, " \u2014 ", b.attendees, " attendees", _jsx("button", { style: { marginLeft: 8 }, onClick: () => deleteBooking(b.id), children: "Delete" })] }, b.id))) })] }));
}
