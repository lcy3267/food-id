import { initUser } from "../api/users";

const USER_ID_KEY = "ai_diet_user_id";
let initPromise = null;

export function getUserId() {
  return uni.getStorageSync(USER_ID_KEY) || "";
}

export function setUserId(userId) {
  uni.setStorageSync(USER_ID_KEY, userId);
}

export async function ensureUserSession() {
  const cached = getUserId();
  if (cached) return cached;

  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      const data = await initUser();
      setUserId(data.userId);
      return data.userId;
    } catch (error) {
      console.error("Failed to init user", error);
      return "";
    } finally {
      initPromise = null;
    }
  })();

  try {
    return await initPromise;
  } catch (error) {
    console.error("Failed to init user", error);
    return "";
  }
}
