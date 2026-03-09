<template>
  <view class="chip" :class="{ selected }" @click="$emit('tap')">
    <text class="chip-label">{{ label }}</text>
  </view>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    required: true
  },
  selected: {
    type: Boolean,
    default: false
  }
});
</script>

<style scoped>
.chip {
  padding: 16rpx 28rpx;
  border-radius: 999rpx;
  border: 2rpx solid #e2e8f0;
  background: #ffffff;
}

.chip.selected {
  border-color: #f97316;
  background: #fff7ed;
  box-shadow: 0 8rpx 18rpx rgba(249, 115, 22, 0.2);
}

.chip-label {
  font-size: 26rpx;
  color: #64748b;
}

.chip.selected .chip-label {
  color: #f97316;
  font-weight: 700;
}
</style>
