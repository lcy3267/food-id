export function getMealByHour(date = new Date()) {
  const hour = date.getHours();
  if (hour >= 5 && hour < 10) return { meal: "早餐", period: "morning" };
  if (hour >= 10 && hour < 14) return { meal: "午餐", period: "noon" };
  if (hour >= 14 && hour < 17) return { meal: "下午茶", period: "afternoon" };
  if (hour >= 17 && hour < 21) return { meal: "晚餐", period: "evening" };
  return { meal: "夜宵", period: "night" };
}
