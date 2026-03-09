function normalizeStringArray(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => typeof item === "string" && item.trim()).map((item) => item.trim());
}

export async function createUser(prisma) {
  return prisma.user.create({ data: {} });
}

export async function getUserById(prisma, userId) {
  return prisma.user.findUnique({ where: { id: userId } });
}

export async function updateUserProfile(prisma, userId, payload) {
  const habits = normalizeStringArray(payload.habit);
  const goals = normalizeStringArray(payload.goal);

  return prisma.user.update({
    where: { id: userId },
    data: {
      age: payload.age?.trim() || null,
      gender: payload.gender?.trim() || null,
      heightCm: Number.isFinite(payload.heightCm) ? payload.heightCm : null,
      weightKg: Number.isFinite(payload.weightKg) ? payload.weightKg : null,
      region: payload.region?.trim() || null,
      dietHabit: habits,
      dietGoal: goals,
      profileFilled: true
    }
  });
}
