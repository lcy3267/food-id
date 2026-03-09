import Fastify from "fastify";
import cors from "@fastify/cors";
import { prismaPlugin } from "./plugins/prisma.js";
import { healthRoutes } from "./routes/healthRoutes.js";
import { userRoutes } from "./routes/userRoutes.js";
import { chatRoutes } from "./routes/chatRoutes.js";

export function createApp() {
  const app = Fastify({ logger: true });

  app.register(cors, {
    origin: true,
    methods: ["GET", "POST", "PUT", "OPTIONS"]
  });

  app.register(prismaPlugin);

  app.register(healthRoutes, { prefix: "/api" });
  app.register(userRoutes, { prefix: "/api/users" });
  app.register(chatRoutes, { prefix: "/api/chat" });

  app.setErrorHandler((error, _request, reply) => {
    app.log.error(error);
    reply.code(error.statusCode || 500).send({
      message: error.message || "Internal server error"
    });
  });

  return app;
}
