import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { bookingCreateSchema, bookingIdSchema, bookingUpdateSchema, } from "@eventbooker/shared";
import { InMemoryStorage } from "./storage";
const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
const storage = new InMemoryStorage();
app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
});
app.get("/api/bookings", async (_req, res) => {
    const items = await storage.list();
    res.json(items);
});
app.get("/api/bookings/:id", async (req, res) => {
    const parse = bookingIdSchema.safeParse(req.params.id);
    if (!parse.success)
        return res.status(400).json({ error: parse.error.flatten() });
    const item = await storage.getById(parse.data);
    if (!item)
        return res.status(404).json({ error: "Not found" });
    res.json(item);
});
app.post("/api/bookings", async (req, res) => {
    const parse = bookingCreateSchema.safeParse(req.body);
    if (!parse.success)
        return res.status(400).json({ error: parse.error.flatten() });
    const created = await storage.create(parse.data);
    res.status(201).json(created);
});
app.patch("/api/bookings/:id", async (req, res) => {
    const idParse = bookingIdSchema.safeParse(req.params.id);
    if (!idParse.success)
        return res.status(400).json({ error: idParse.error.flatten() });
    const bodyParse = bookingUpdateSchema.safeParse(req.body);
    if (!bodyParse.success)
        return res.status(400).json({ error: bodyParse.error.flatten() });
    const updated = await storage.update(idParse.data, bodyParse.data);
    if (!updated)
        return res.status(404).json({ error: "Not found" });
    res.json(updated);
});
app.delete("/api/bookings/:id", async (req, res) => {
    const parse = bookingIdSchema.safeParse(req.params.id);
    if (!parse.success)
        return res.status(400).json({ error: parse.error.flatten() });
    const existed = await storage.delete(parse.data);
    if (!existed)
        return res.status(404).json({ error: "Not found" });
    res.status(204).send();
});
const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`server listening on :${port}`);
});
