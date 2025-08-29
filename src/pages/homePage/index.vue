<template>
  <page>
    <u-navbar title="首页" fixed></u-navbar>
    <view class="content">
      <ThemedCard size="medium" :shadow="true">
        <template #header>
          <text class="card-title">欢迎使用</text>
        </template>
        <view class="card-body">
          <text>首页内容</text>
          <button @click="increment">Count is: {{ count }}</button>
        </view>
        <template #footer>
          <text class="card-footer-text">更多功能敬请期待</text>
        </template>
      </ThemedCard>
	    <page  :data-theme="currentTheme">
	        <text class="title">主题设置</text>
	        
	        <view class="theme-info">
	          <text>当前主题: {{ currentTheme }}</text>
	          <text>系统偏好: {{ isSystemDark ? '深色' : '浅色' }}</text>
	          <text>模式: {{ isAutoMode ? '自动' : '手动' }}</text>
	        </view>
	        
	        <view class="theme-controls">
	          <button @click="setTheme('light')" :class="{ active: currentTheme === 'light' }">
	            浅色模式
	          </button>
	          <button @click="setTheme('dark')" :class="{ active: currentTheme === 'dark' }">
	            深色模式
	          </button>
	          <button @click="setTheme('auto')" :class="{ active: isAutoMode }">
	            自动模式
	          </button>
	        </view>
	        
	        <button class="toggle-btn" @click="toggleTheme">
	          切换主题
	        </button>
	      </page>
    </view>
  </page>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue";

const count = ref(0);
import { useTheme } from '../../utils/useTheme';

const { 
  currentTheme, 
  toggleTheme, 
  setTheme,
  isAutoMode,
  isSystemDark 
} = useTheme();

const increment = () => {
  count.value++;
  console.log('Count incremented:', count.value);
};

onMounted(() => {
  console.log('HomePage mounted');
});
</script>

<style lang="scss">
.page {
  min-height: 100vh;
  background-color: #f8f8f8;
}

.content {
  padding: 16rpx;
}

.card-title {
  font-size: 32rpx;
  font-weight: bold;
  color: var(--color-text);
}

.card-body {
  padding: 20rpx 0;
}

.card-footer-text {
  font-size: 24rpx;
  color: var(--color-text-secondary);
}
.container[data-theme="light"] {
  --color-background: #FFFFFF;
  --color-text: #000000;
}

.container[data-theme="dark"] {
  --color-background: #000000;
  --color-text: #FFFFFF;
}

.container {
  background-color: var(--color-background);
  color: var(--color-text);
  padding: 32rpx;
  min-height: 100vh;
}

.theme-controls button.active {
  background-color: var(--color-primary);
  color: white;
}
</style>