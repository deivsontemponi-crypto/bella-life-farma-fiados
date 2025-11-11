
import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import { hashPassword, comparePassword } from "../lib/hash";

export default function (prisma: PrismaClient) {
  const router = Router();

  router.post("/register", async (req, res) => {
    const { name, email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Missing" });
    const existing = await prisma.user.findUnique({ where: { email }});
    if (existing) return res.status(400).json({ error: "Email already" });
    const hashed = await hashPassword(password);
    const user = await prisma.user.create({ data: { name, email, password: hashed }});
    return res.json({ id: user.id, email: user.email });
  });

  router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Missing" });
    const user = await prisma.user.findUnique({ where: { email }});
    if (!user) return res.status(401).json({ error: "Invalid credentials" });
    const ok = await comparePassword(password, user.password);
    if (!ok) return res.status(401).json({ error: "Invalid credentials" });
    const secret = process.env.JWT_SECRET || "supersecret_dev";
    const token = jwt.sign({ userId: user.id }, secret, { expiresIn: "8h" });
    res.json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role }});
  });

  return router;
}
