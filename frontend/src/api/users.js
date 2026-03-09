import { request } from "../utils/request";

export function initUser() {
  return request("/users/init", { method: "POST" });
}

export function getUser(userId) {
  return request(`/users/${userId}`);
}

export function updateProfile(userId, payload) {
  return request(`/users/${userId}/profile`, {
    method: "PUT",
    data: payload
  });
}
