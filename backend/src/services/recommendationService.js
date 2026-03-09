import { getMealByHour } from "../utils/meal.js";

function toArray(value) {
  if (Array.isArray(value)) return value.filter(Boolean);
  return [];
}

export function buildSystemPrompt(user) {
  const { meal } = getMealByHour(new Date());
  const goals = toArray(user.dietGoal).join("、") || "未设置";
  const habits = toArray(user.dietHabit).join("、") || "未设置";

  return [
    "你是 AI 饮食伴侣，语气友好、直接、实用。",
    `用户信息: 年龄=${user.age || "未知"}, 性别=${user.gender || "未知"}, 身高=${user.heightCm || "未知"}cm, 体重=${user.weightKg || "未知"}kg, 地区=${user.region || "未知"}`,
    `饮食习惯: ${habits}`,
    `饮食目标: ${goals}`,
    `现在处于${meal}时段，请优先给出${meal}建议。`,
    "回答必须包含: 1) 可执行的餐食方案 2) 注意事项 3) 一天饮食策略。",
    "若用户目标是减脂/控糖，要明确热量和碳水控制思路。"
  ].join("\n");
}

export function buildFallbackReply(user, message) {
  const { meal } = getMealByHour(new Date());
  const region = user.region || "你所在城市";
  const goal = (Array.isArray(user.dietGoal) && user.dietGoal[0]) || "健康饮食";

  return [
    `先给你一份${meal}建议（${region} / 目标:${goal}）：`,
    "1) 主食: 糙米饭半碗或玉米 1 根",
    "2) 蛋白: 清蒸鱼/鸡胸/豆腐任选 1 份",
    "3) 蔬菜: 深色叶菜 2 掌心",
    "4) 饮品: 无糖茶或白水",
    "注意事项: 少油炸、少含糖饮料，晚餐尽量在睡前 3 小时完成。",
    "整体方法: 每餐先吃菜和蛋白，再吃主食，连续执行 7 天观察体重和精神状态。",
    message ? `你刚刚问的是: ${message}` : "你也可以直接告诉我冰箱里有什么食材，我会给你更具体菜单。"
  ].join("\n");
}
