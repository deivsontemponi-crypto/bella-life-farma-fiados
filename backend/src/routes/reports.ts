
import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { authMiddleware } from "../middlewares/auth";

export default function(prisma: PrismaClient) {
  const router = Router();
  const auth = authMiddleware(prisma);

  // overdue: returns sales with dueDate < today and not paid
  router.get("/overdue", auth, async (req, res) => {
    const days = Number(req.query.days || 0);
    const now = new Date();
    const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
    const sales = await prisma.sale.findMany({
      where: {
        dueDate: { lt: cutoff },
        status: { not: "paid" }
      },
      include: { client: true, payments: true }
    });
    res.json(sales);
  });

  // balances per client (sum of open sales - payments)
  router.get("/balances", auth, async (_req, res) => {
    const clients = await prisma.client.findMany({
      include: {
        sales: { include: { payments: true } }
      }
    });
    const result = clients.map(c => {
      const totalSales = c.sales.reduce((s, sale) => s + sale.totalAmount, 0);
      const totalPayments = c.sales.reduce((s, sale) => s + sale.payments.reduce((sp, p) => sp + p.amount, 0), 0);
      return { clientId: c.id, clientName: c.name, balance: totalSales - totalPayments };
    });
    res.json(result);
  });

  return router;
}
