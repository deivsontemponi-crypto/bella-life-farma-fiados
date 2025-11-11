
import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import authRouter from "./routes/auth";
import clientsRouter from "./routes/clients";
import salesRouter from "./routes/sales";
import reportsRouter from "./routes/reports";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/api/auth", authRouter(prisma));
app.use("/api/clients", clientsRouter(prisma));
app.use("/api/sales", salesRouter(prisma));
app.use("/api/reports", reportsRouter(prisma));

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
