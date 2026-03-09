import { request } from "../utils/request";

export function getProactiveRecommendation(userId) {
  return request("/chat/recommendation", {
    method: "POST",
    data: { userId }
  });
}

export function sendChatMessage(userId, message) {
  return request("/chat/message", {
    method: "POST",
    data: { userId, message }
  });
}
