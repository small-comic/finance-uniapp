<template>
  <view class="themed-card" :class="[size, shadow && 'with-shadow']">
    <view v-if="$slots.header" class="card-header">
      <slot name="header"></slot>
    </view>
    <view class="card-content">
      <slot></slot>
    </view>
    <view v-if="$slots.footer" class="card-footer">
      <slot name="footer"></slot>
    </view>
  </view>
</template>

<script setup lang="ts">
	
withDefaults(defineProps<{
  size?: 'small' | 'medium' | 'large';
  shadow?: boolean;
}>(), {
  size: 'medium',
  shadow: true
});

</script>

<style lang="scss" scoped>
@import './index.scss';

</style>