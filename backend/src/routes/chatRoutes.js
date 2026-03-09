import { getUserById } from "../repositories/userRepository.js";
import { createDeepseekCompletion } from "../services/deepseekService.js";
import { buildFallbackReply, buildSystemPrompt } from "../services/recommendationService.js";
import { getMealByHour } from "../utils/meal.js";

export async function chatRoutes(fastify) {
  fastify.post("/recommendation", async (request, reply) => {
    const { userId } = request.body || {};

    if (!userId) {
      return reply.code(400).send({ message: "userId is required" });
    }

    const user = await getUserById(fastify.prisma, userId);
    if (!user) {
      return reply.code(404).send({ message: "User not found" });
    }

    const { meal } = getMealByHour(new Date());
    const systemPrompt = buildSystemPrompt(user);
    const messages = [{ role: "user", content: `现在是${meal}时间，请给我推荐今天的${meal}。` }];

    let text;
    try {
      text = await createDeepseekCompletion({ systemPrompt, messages });
    } catch (error) {
      fastify.log.error(error, "DeepSeek recommendation failed");
      text = null;
    }

    return {
      meal,
      reply: text || buildFallbackReply(user, "")
    };
  });

  fastify.post("/message", async (request, reply) => {
    const { userId, message } = request.body || {};

    if (!userId || !message) {
      return reply.code(400).send({ message: "userId and message are required" });
    }

    const user = await getUserById(fastify.prisma, userId);
    if (!user) {
      return reply.code(404).send({ message: "User not found" });
    }

    const systemPrompt = buildSystemPrompt(user);
    const messages = [{ role: "user", content: message }];

    let text;
    try {
      text = await createDeepseekCompletion({ systemPrompt, messages });
    } catch (error) {
      fastify.log.error(error, "DeepSeek chat failed");
      text = null;
    }

    return {
      reply: text || buildFallbackReply(user, message)
    };
  });
}
