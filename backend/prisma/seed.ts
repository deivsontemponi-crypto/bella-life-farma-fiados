import { PrismaClient } from "@prisma/client";
import { hash } from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  // clear existing
  await prisma.payment.deleteMany();
  await prisma.sale.deleteMany();
  await prisma.client.deleteMany();
  await prisma.user.deleteMany();

  // create admin user
  const passwordHash = await hash("123456", 10);
  const admin = await prisma.user.create({
    data: {
      name: "Admin Bella",
      email: "admin@empresa.com",
      password: passwordHash,
      role: "admin"
    }
  });

  // create clients
  const maria = await prisma.client.create({ data: { name: "Maria Oliveira", phone: "11999990001", email: "maria@example.com", creditLimit: 500 }});
  const joao = await prisma.client.create({ data: { name: "João Santos", phone: "11999990002", email: "joao@example.com", creditLimit: 300 }});
  const carlos = await prisma.client.create({ data: { name: "Carlos Pereira", phone: "11999990003", email: "carlos@example.com", creditLimit: 200 }});

  // create sales
  const sale1 = await prisma.sale.create({ data: { clientId: maria.id, description: "Fiado - compra medicamentos", totalAmount: 150.0, dueDate: new Date(Date.now() + 7*24*60*60*1000) }});
  const sale2 = await prisma.sale.create({ data: { clientId: joao.id, description: "Fiado - compra itens de perfumaria", totalAmount: 80.0, dueDate: new Date(Date.now() - 5*24*60*60*1000) }});
  const sale3 = await prisma.sale.create({ data: { clientId: carlos.id, description: "Fiado - suplementos", totalAmount: 200.0, dueDate: new Date(Date.now() + 14*24*60*60*1000) }});
  const sale4 = await prisma.sale.create({ data: { clientId: maria.id, description: "Fiado - entrega de remédio", totalAmount: 50.0, dueDate: new Date(Date.now() - 2*24*60*60*1000) }});

  // payments
  await prisma.payment.create({ data: { saleId: sale2.id, amount: 30.0, method: "cash", paidById: admin.id }});
  await prisma.payment.create({ data: { saleId: sale4.id, amount: 25.0, method: "card", paidById: admin.id }});

  console.log("Seed finished.");
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => {
    await prisma.$disconnect();
  });
