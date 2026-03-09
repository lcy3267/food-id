<template>
  <view class="row" :class="{ mine: role === 'user' }">
    <view v-if="role === 'assistant'" class="avatar">AI</view>
    <view class="bubble" :class="{ mine: role === 'user' }">
      <text class="bubble-text">{{ content }}</text>
    </view>
  </view>
</template>

<script setup>
defineProps({
  role: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  }
});
</script>

<style scoped>
.row {
  display: flex;
  gap: 16rpx;
  margin-bottom: 20rpx;
  align-items: flex-end;
}

.row.mine {
  flex-direction: row-reverse;
}

.avatar {
  width: 60rpx;
  height: 60rpx;
  border-radius: 999rpx;
  background: linear-gradient(135deg, #f97316, #ec4899);
  color: #ffffff;
  font-size: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  flex-shrink: 0;
}

.bubble {
  max-width: 78%;
  border-radius: 10rpx 28rpx 28rpx 28rpx;
  background: #ffffff;
  padding: 20rpx 24rpx;
  box-shadow: 0 8rpx 22rpx rgba(15, 23, 42, 0.06);
}

.bubble.mine {
  border-radius: 28rpx 10rpx 28rpx 28rpx;
  background: linear-gradient(135deg, #f97316, #ec4899);
}

.bubble-text {
  font-size: 28rpx;
  line-height: 1.6;
  color: #1e293b;
  white-space: pre-wrap;
}

.bubble.mine .bubble-text {
  color: #ffffff;
}
</style>
