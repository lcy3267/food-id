import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function prismaPlugin(fastify) {
  fastify.decorate("prisma", prisma);

  fastify.addHook("onClose", async () => {
    await prisma.$disconnect();
  });
}
