
import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { authMiddleware } from "../middlewares/auth";

export default function(prisma: PrismaClient) {
  const router = Router();
  const auth = authMiddleware(prisma);

  router.post("/", auth, async (req, res) => {
    const { clientId, description, totalAmount, dueDate } = req.body;
    if (!clientId || !totalAmount) return res.status(400).json({ error: "Missing" });
    const sale = await prisma.sale.create({ data: {
      clientId,
      description,
      totalAmount: Number(totalAmount),
      dueDate: dueDate ? new Date(dueDate) : null
    }});
    res.json(sale);
  });

  router.get("/", auth, async (req, res) => {
    const clientId = req.query.clientId ? Number(req.query.clientId) : undefined;
    const sales = await prisma.sale.findMany({
      where: { clientId },
      include: { payments: true },
      orderBy: { createdAt: "desc" }
    });
    res.json(sales);
  });

  router.get("/:id", auth, async (req, res) => {
    const id = Number(req.params.id);
    const sale = await prisma.sale.findUnique({ where: { id }, include: { payments: true }});
    if (!sale) return res.status(404).json({ error: "Not found" });
    res.json(sale);
  });

  router.post("/:id/payments", auth, async (req, res) => {
    const saleId = Number(req.params.id);
    const { amount, method } = req.body;
    if (!amount) return res.status(400).json({ error: "Missing amount" });
    const payment = await prisma.payment.create({ data: { saleId, amount: Number(amount), method, paidById: (req as any).user.id }});
    // update sale status
    const payments = await prisma.payment.findMany({ where: { saleId }});
    const totalPaid = payments.reduce((s, p) => s + p.amount, 0);
    const sale = await prisma.sale.update({
      where: { id: saleId },
      data: { status: totalPaid >= (await prisma.sale.findUnique({ where: { id: saleId } })).totalAmount ? "paid" : "partially_paid" }
    });
    res.json({ payment, sale });
  });

  return router;
}
