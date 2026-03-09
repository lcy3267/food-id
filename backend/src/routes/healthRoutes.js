export async function healthRoutes(fastify) {
  fastify.get("/health", async () => {
    return { ok: true, now: new Date().toISOString() };
  });
}
