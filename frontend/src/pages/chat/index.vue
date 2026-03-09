<template>
  <view class="page">
    <view class="topbar">
      <view class="avatar">AI</view>
      <view>
        <text class="title">食刻AI伴侣</text>
        <text class="status">在线 · 随时为你服务</text>
      </view>
      <view class="tag">{{ userTag }}</view>
    </view>

    <scroll-view class="message-wrap" scroll-y :scroll-into-view="bottomId" scroll-with-animation>
      <view class="message-inner">
        <ChatBubble
          v-for="(item, index) in messages"
          :key="`${index}-${item.role}`"
          :role="item.role"
          :content="item.content"
        />
        <view v-if="loading" class="typing">AI 正在生成推荐...</view>
        <view :id="bottomId" />
      </view>
    </scroll-view>

    <scroll-view class="quick-wrap" scroll-x>
      <view class="quick-row">
        <view
          v-for="item in QUICK_SUGGESTIONS"
          :key="item"
          class="quick-btn"
          @tap="input = item"
        >
          <text class="quick-text">{{ item }}</text>
        </view>
      </view>
    </scroll-view>

    <view class="input-wrap">
      <textarea
        v-model="input"
        class="input"
        auto-height
        maxlength="300"
        placeholder="和食刻聊聊你想吃什么..."
      />
      <button class="send-btn" :disabled="!input.trim() || loading" @tap="sendMessage">发送</button>
    </view>
  </view>
</template>

<script setup>
import { computed, nextTick, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import ChatBubble from "../../components/ChatBubble.vue";
import { QUICK_SUGGESTIONS } from "../../constants/options";
import { getProactiveRecommendation, sendChatMessage } from "../../api/chat";
import { getUser } from "../../api/users";
import { ensureUserSession, getUserId } from "../../utils/session";

const loading = ref(false);
const input = ref("");
const messages = ref([]);
const bottomId = ref("bottom-anchor");
const userInfo = ref(null);

const userTag = computed(() => {
  if (!userInfo.value) return "";
  const goal = Array.isArray(userInfo.value.dietGoal) ? userInfo.value.dietGoal[0] : "";
  return `${userInfo.value.region || "未设置地区"} · ${goal || "未设置目标"}`;
});

onLoad(async () => {
  await ensureUserSession();
  const userId = getUserId();

  if (!userId) {
    uni.showToast({ title: "用户初始化失败", icon: "none" });
    return;
  }

  await bootstrap(userId);
});

async function bootstrap(userId) {
  try {
    const userRes = await getUser(userId);
    userInfo.value = userRes.user;

    if (!userInfo.value.profileFilled) {
      uni.redirectTo({ url: "/pages/onboarding/index" });
      return;
    }

    const greeting = `嗨，我是你的 AI 饮食伴侣。\n我会根据你的地区和目标给出实用建议。`;
    messages.value.push({ role: "assistant", content: greeting });

    loading.value = true;
    const recRes = await getProactiveRecommendation(userId);
    messages.value.push({ role: "assistant", content: recRes.reply });
    await scrollToBottom();
  } catch (error) {
    uni.showToast({ title: error.message || "加载失败", icon: "none" });
  } finally {
    loading.value = false;
  }
}

async function sendMessage() {
  const message = input.value.trim();
  if (!message || loading.value) return;

  const userId = getUserId();
  if (!userId) return;

  messages.value.push({ role: "user", content: message });
  input.value = "";
  await scrollToBottom();

  loading.value = true;
  try {
    const res = await sendChatMessage(userId, message);
    messages.value.push({ role: "assistant", content: res.reply });
  } catch (error) {
    messages.value.push({ role: "assistant", content: "网络异常，请稍后重试。" });
  } finally {
    loading.value = false;
    await scrollToBottom();
  }
}

async function scrollToBottom() {
  bottomId.value = `bottom-anchor-${Date.now()}`;
  await nextTick();
}
</script>

<style scoped>
.page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #fff7ed 0%, #fdf2f8 100%);
}

.topbar {
  padding: 52rpx 28rpx 20rpx;
  display: flex;
  gap: 16rpx;
  align-items: center;
  background: rgba(255, 255, 255, 0.9);
  border-bottom: 2rpx solid #fde8d8;
}

.avatar {
  width: 70rpx;
  height: 70rpx;
  border-radius: 999rpx;
  background: linear-gradient(135deg, #f97316, #ec4899);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
  font-weight: 700;
}

.title {
  display: block;
  color: #1e293b;
  font-size: 30rpx;
  font-weight: 800;
}

.status {
  display: block;
  color: #22c55e;
  font-size: 22rpx;
  margin-top: 4rpx;
}

.tag {
  margin-left: auto;
  background: #f1f5f9;
  border-radius: 999rpx;
  color: #64748b;
  font-size: 22rpx;
  padding: 8rpx 18rpx;
}

.message-wrap {
  flex: 1;
}

.message-inner {
  padding: 24rpx;
}

.typing {
  font-size: 24rpx;
  color: #94a3b8;
  padding-left: 16rpx;
}

.quick-wrap {
  height: 80rpx;
  white-space: nowrap;
}

.quick-row {
  display: inline-flex;
  gap: 12rpx;
  padding: 8rpx 24rpx;
}

.quick-btn {
  border-radius: 999rpx;
  border: 2rpx solid #fed7aa;
  background: #fff7ed;
  padding: 8rpx 20rpx;
}

.quick-text {
  color: #f97316;
  font-size: 24rpx;
}

.input-wrap {
  display: flex;
  gap: 12rpx;
  align-items: flex-end;
  padding: 16rpx 24rpx 30rpx;
  background: rgba(255, 255, 255, 0.92);
  border-top: 2rpx solid #fde8d8;
}

.input {
  flex: 1;
  max-height: 220rpx;
  border: 2rpx solid #e2e8f0;
  border-radius: 24rpx;
  background: #ffffff;
  padding: 14rpx 18rpx;
  font-size: 28rpx;
  line-height: 1.5;
}

.send-btn {
  border: none;
  border-radius: 999rpx;
  padding: 0 28rpx;
  height: 72rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 26rpx;
  font-weight: 700;
  background: linear-gradient(135deg, #f97316, #ec4899);
}

.send-btn[disabled] {
  opacity: 0.5;
}
</style>
