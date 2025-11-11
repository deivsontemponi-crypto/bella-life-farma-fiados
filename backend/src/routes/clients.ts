
import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { authMiddleware } from "../middlewares/auth";

export default function(prisma: PrismaClient) {
  const router = Router();
  const auth = authMiddleware(prisma);

  router.get("/", auth, async (req, res) => {
    const q = String(req.query.q || "");
    const clients = await prisma.client.findMany({
      where: { name: { contains: q } },
      orderBy: { createdAt: "desc" }
    });
    res.json(clients);
  });

  router.post("/", auth, async (req, res) => {
    const { name, phone, email, address, creditLimit } = req.body;
    if (!name) return res.status(400).json({ error: "Missing name" });
    const client = await prisma.client.create({ data: { name, phone, email, address, creditLimit: creditLimit || 0 }});
    res.json(client);
  });

  router.get("/:id", auth, async (req, res) => {
    const id = Number(req.params.id);
    const client = await prisma.client.findUnique({
      where: { id },
      include: { sales: { include: { payments: true }, orderBy: { createdAt: "desc" } } }
    });
    if (!client) return res.status(404).json({ error: "Not found" });
    res.json(client);
  });

  router.put("/:id", auth, async (req, res) => {
    const id = Number(req.params.id);
    const data = req.body;
    const updated = await prisma.client.update({ where: { id }, data });
    res.json(updated);
  });

  return router;
}
