import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with A family app that families can use to manage day to day living for the parents and children", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
