<template>
  <view class="progress-row">
    <view
      v-for="(_, index) in total"
      :key="index"
      class="bar"
      :class="{
        done: index < step,
        active: index === step
      }"
    />
  </view>
</template>

<script setup>
defineProps({
  step: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  }
});
</script>

<style scoped>
.progress-row {
  display: flex;
  gap: 10rpx;
  margin-bottom: 24rpx;
}

.bar {
  flex: 1;
  height: 10rpx;
  border-radius: 20rpx;
  background: #e2e8f0;
}

.bar.done {
  background: linear-gradient(90deg, #f97316, #ec4899);
}

.bar.active {
  background: linear-gradient(90deg, #f97316, #fbbf24);
}
</style>
