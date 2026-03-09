<template>
  <view class="page">
    <view class="header">
      <view class="brand-wrap">
        <text class="brand">AI饮食伴侣</text>
        <text class="step-text">{{ step + 1 }} / {{ steps.length }}</text>
      </view>
      <ProgressDots :step="step" :total="steps.length" />
      <text class="title">{{ currentStep.title }}</text>
      <text class="subtitle">{{ currentStep.subtitle }}</text>
    </view>

    <scroll-view scroll-y class="content">
      <view v-if="currentStep.id === 'age'" class="chips-wrap">
        <OptionChip
          v-for="item in AGE_GROUPS"
          :key="item"
          :label="item"
          :selected="form.age === item"
          @tap="setField('age', item)"
        />
      </view>

      <view v-if="currentStep.id === 'gender'" class="chips-wrap">
        <OptionChip
          v-for="item in GENDER_OPTIONS"
          :key="item"
          :label="item"
          :selected="form.gender === item"
          @tap="setField('gender', item)"
        />
      </view>

      <view v-if="currentStep.id === 'body'" class="input-col">
        <view class="input-card">
          <text class="input-label">身高(cm)</text>
          <input v-model="form.heightCm" class="input" type="number" placeholder="例如 170" />
        </view>
        <view class="input-card">
          <text class="input-label">体重(kg)</text>
          <input v-model="form.weightKg" class="input" type="number" placeholder="例如 60" />
        </view>
      </view>

      <view v-if="currentStep.id === 'region'" class="input-col">
        <view class="chips-wrap">
          <OptionChip
            v-for="item in REGIONS"
            :key="item"
            :label="item"
            :selected="form.region === item"
            @tap="setField('region', item)"
          />
        </view>
        <view class="input-card">
          <text class="input-label">其他城市可手动输入</text>
          <input v-model="form.region" class="input" placeholder="例如 苏州" />
        </view>
      </view>

      <view v-if="currentStep.id === 'habit'" class="card-list">
        <view
          v-for="item in HABIT_OPTIONS"
          :key="item"
          class="select-card"
          :class="{ active: form.habit.includes(item) }"
          @tap="toggleArray('habit', item)"
        >
          <text class="select-title">{{ item }}</text>
        </view>
      </view>

      <view v-if="currentStep.id === 'goal'" class="card-list">
        <view
          v-for="item in GOAL_OPTIONS"
          :key="item"
          class="select-card goal"
          :class="{ active: form.goal.includes(item) }"
          @tap="toggleArray('goal', item)"
        >
          <text class="select-title">{{ item }}</text>
        </view>
      </view>
    </scroll-view>

    <view class="footer">
      <button class="next-btn" :disabled="!canNext || submitting" @tap="nextStep">
        {{ step < steps.length - 1 ? '继续' : submitting ? '提交中...' : '完成并进入聊天' }}
      </button>
      <button v-if="step > 0" class="back-btn" @tap="step = step - 1">返回上一步</button>
    </view>
  </view>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import { onShow } from "@dcloudio/uni-app";
import ProgressDots from "../../components/ProgressDots.vue";
import OptionChip from "../../components/OptionChip.vue";
import {
  AGE_GROUPS,
  GENDER_OPTIONS,
  GOAL_OPTIONS,
  HABIT_OPTIONS,
  REGIONS,
  STEPS
} from "../../constants/options";
import { updateProfile } from "../../api/users";
import { ensureUserSession, getUserId } from "../../utils/session";

const steps = STEPS;
const step = ref(0);
const submitting = ref(false);

const form = reactive({
  age: "",
  gender: "",
  heightCm: "",
  weightKg: "",
  region: "",
  habit: [],
  goal: []
});

const currentStep = computed(() => steps[step.value]);

const canNext = computed(() => {
  const id = currentStep.value.id;
  if (id === "age") return !!form.age;
  if (id === "gender") return !!form.gender;
  if (id === "body") return !!form.heightCm && !!form.weightKg;
  if (id === "region") return !!form.region;
  if (id === "habit") return form.habit.length > 0;
  if (id === "goal") return form.goal.length > 0;
  return false;
});

onShow(async () => {
  await ensureUserSession();
  const userId = getUserId();
  if (!userId) {
    uni.showToast({ title: "用户初始化失败", icon: "none" });
  }
});

function setField(key, value) {
  form[key] = value;
}

function toggleArray(key, value) {
  if (form[key].includes(value)) {
    form[key] = form[key].filter((item) => item !== value);
    return;
  }
  form[key] = [...form[key], value];
}

async function nextStep() {
  if (!canNext.value || submitting.value) return;

  if (step.value < steps.length - 1) {
    step.value += 1;
    return;
  }

  const userId = getUserId();
  if (!userId) {
    uni.showToast({ title: "缺少用户ID", icon: "none" });
    return;
  }

  submitting.value = true;
  try {
    await updateProfile(userId, {
      age: form.age,
      gender: form.gender,
      heightCm: Number(form.heightCm),
      weightKg: Number(form.weightKg),
      region: form.region,
      habit: form.habit,
      goal: form.goal
    });

    uni.navigateTo({ url: "/pages/chat/index" });
  } catch (error) {
    uni.showToast({
      title: error.message || "保存失败",
      icon: "none"
    });
  } finally {
    submitting.value = false;
  }
}
</script>

<style scoped>
.page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(160deg, #fff7ed 0%, #fdf2f8 50%, #eff6ff 100%);
}

.header {
  padding: 56rpx 40rpx 12rpx;
}

.brand-wrap {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.brand {
  font-size: 44rpx;
  font-weight: 800;
  color: #f97316;
}

.step-text {
  color: #94a3b8;
  font-size: 24rpx;
}

.title {
  display: block;
  font-size: 46rpx;
  font-weight: 800;
  color: #1e293b;
}

.subtitle {
  display: block;
  font-size: 26rpx;
  color: #94a3b8;
  margin-top: 8rpx;
}

.content {
  flex: 1;
  padding: 24rpx 40rpx;
}

.chips-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.input-col {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.input-card {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 24rpx;
  box-shadow: 0 8rpx 20rpx rgba(15, 23, 42, 0.05);
}

.input-label {
  display: block;
  font-size: 24rpx;
  color: #64748b;
  margin-bottom: 12rpx;
}

.input {
  width: 100%;
  border: 2rpx solid #e2e8f0;
  border-radius: 18rpx;
  padding: 16rpx;
  font-size: 30rpx;
  color: #1e293b;
}

.card-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.select-card {
  background: #ffffff;
  border-radius: 22rpx;
  padding: 24rpx;
  border: 2rpx solid #e2e8f0;
}

.select-card.active {
  border-color: #f97316;
  background: #fff7ed;
}

.select-card.goal.active {
  border-color: #ec4899;
  background: #fdf2f8;
}

.select-title {
  font-size: 30rpx;
  color: #1e293b;
  font-weight: 700;
}

.footer {
  padding: 24rpx 40rpx 40rpx;
}

.next-btn {
  width: 100%;
  border-radius: 24rpx;
  border: none;
  padding: 18rpx;
  color: #ffffff;
  font-size: 30rpx;
  font-weight: 700;
  background: linear-gradient(135deg, #f97316, #ec4899);
}

.next-btn[disabled] {
  opacity: 0.5;
}

.back-btn {
  margin-top: 18rpx;
  border: none;
  background: transparent;
  color: #94a3b8;
  font-size: 26rpx;
}
</style>
