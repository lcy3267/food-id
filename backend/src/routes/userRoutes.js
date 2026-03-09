import { createUser, getUserById, updateUserProfile } from "../repositories/userRepository.js";

function parseNumber(value) {
  if (value === undefined || value === null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export async function userRoutes(fastify) {
  fastify.post("/init", async (_request, reply) => {
    const user = await createUser(fastify.prisma);
    return reply.code(201).send({ userId: user.id, user });
  });

  fastify.get("/:userId", async (request, reply) => {
    const { userId } = request.params;
    const user = await getUserById(fastify.prisma, userId);

    if (!user) {
      return reply.code(404).send({ message: "User not found" });
    }

    return { user };
  });

  fastify.put("/:userId/profile", async (request, reply) => {
    const { userId } = request.params;
    const body = request.body || {};

    const user = await getUserById(fastify.prisma, userId);
    if (!user) {
      return reply.code(404).send({ message: "User not found" });
    }

    const payload = {
      age: body.age,
      gender: body.gender,
      heightCm: parseNumber(body.heightCm),
      weightKg: parseNumber(body.weightKg),
      region: body.region,
      habit: body.habit,
      goal: body.goal
    };

    if (!payload.age || !payload.gender || !payload.heightCm || !payload.weightKg || !payload.region) {
      return reply.code(400).send({ message: "Missing required profile fields" });
    }

    const updated = await updateUserProfile(fastify.prisma, userId, payload);
    return { user: updated };
  });
}
