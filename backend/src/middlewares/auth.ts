
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

export function authMiddleware(prisma: PrismaClient) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const auth = req.headers.authorization;
    if (!auth) return res.status(401).json({ error: "No token" });
    const token = auth.split(" ")[1];
    try {
      const secret = process.env.JWT_SECRET || "supersecret_dev";
      const payload: any = jwt.verify(token, secret);
      const user = await prisma.user.findUnique({ where: { id: payload.userId }});
      if (!user) return res.status(401).json({ error: "Invalid token (user not found)" });
      // attach user
      (req as any).user = { id: user.id, email: user.email, role: user.role };
      next();
    } catch (err) {
      return res.status(401).json({ error: "Invalid token" });
    }
  };
}
