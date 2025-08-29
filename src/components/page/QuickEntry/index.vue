<template>
  <view class="quick-entry" :class="[layout, { 'is-grid': layout === 'grid' }]">
    <view class="entry-header" v-if="title">
      <text class="entry-title">{{ title }}</text>
      <text class="entry-subtitle" v-if="subtitle">{{ subtitle }}</text>
    </view>
    
    <view 
      class="entry-grid" 
      :class="`grid-cols-${columns}`"
      v-if="layout === 'grid'"
    >
      <view 
        v-for="item in entries" 
        :key="item.id"
        class="entry-item"
        :class="{ 'is-disabled': item.disabled }"
        @click="handleItemClick(item)"
      >
        <view class="entry-icon">
          <u-icon 
            :name="item.icon" 
            :size="iconSize"
            :color="item.disabled ? '#ccc' : item.iconColor || 'var(--color-primary)'"
          />
          <view v-if="item.badge" class="entry-badge">
            {{ item.badge }}
          </view>
        </view>
        <text class="entry-text">{{ item.name }}</text>
        <text v-if="item.desc" class="entry-desc">{{ item.desc }}</text>
      </view>
    </view>
    
    <scroll-view 
      v-else-if="layout === 'horizontal'"
      class="entry-scroll"
      scroll-x
      show-scrollbar="false"
    >
      <view class="entry-list">
        <view 
          v-for="item in entries" 
          :key="item.id"
          class="entry-item horizontal"
          :class="{ 'is-disabled': item.disabled }"
          @click="handleItemClick(item)"
        >
          <view class="entry-icon">
            <u-icon 
              :name="item.icon" 
              :size="iconSize"
              :color="item.disabled ? '#ccc' : item.iconColor || 'var(--color-primary)'"
            />
            <view v-if="item.badge" class="entry-badge">
              {{ item.badge }}
            </view>
          </view>
          <text class="entry-text">{{ item.name }}</text>
        </view>
      </view>
    </scroll-view>
    
    <view v-else class="entry-list vertical">
      <view 
        v-for="item in entries" 
        :key="item.id"
        class="entry-item vertical"
        :class="{ 'is-disabled': item.disabled }"
        @click="handleItemClick(item)"
      >
        <view class="entry-left">
          <view class="entry-icon">
            <u-icon 
              :name="item.icon" 
              :size="iconSize"
              :color="item.disabled ? '#ccc' : item.iconColor || 'var(--color-primary)'"
            />
            <view v-if="item.badge" class="entry-badge">
              {{ item.badge }}
            </view>
          </view>
          <view class="entry-content">
            <text class="entry-text">{{ item.name }}</text>
            <text v-if="item.desc" class="entry-desc">{{ item.desc }}</text>
          </view>
        </view>
        <u-icon name="arrow-right" size="24" color="var(--color-text-secondary)" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
interface EntryItem {
  id: string;
  name: string;
  desc?: string;
  icon: string;
  iconColor?: string;
  url?: string;
  badge?: string | number;
  disabled?: boolean;
  action?: () => void;
}

interface Props {
  entries: EntryItem[];
  title?: string;
  subtitle?: string;
  layout?: 'grid' | 'horizontal' | 'vertical';
  columns?: 2 | 3 | 4 | 5;
  iconSize?: number | string;
}

const props = withDefaults(defineProps<Props>(), {
  layout: 'grid',
  columns: 4,
  iconSize: 48
});

const emit = defineEmits<{
  itemClick: [item: EntryItem];
}>();

const handleItemClick = (item: EntryItem) => {
  if (item.disabled) return;
  
  if (item.action) {
    item.action();
  } else if (item.url) {
    // 判断是否为外部链接
    if (item.url.startsWith('http')) {
      // @ts-ignore
      uni.showModal({
        title: '提示',
        content: '即将跳转到外部链接',
        success: (res) => {
          if (res.confirm) {
            // @ts-ignore
            uni.openLocation({ url: item.url });
          }
        }
      });
    } else {
      // 内部路由跳转
      // @ts-ignore
      uni.navigateTo({ url: item.url });
    }
  }
  
  emit('itemClick', item);
};
</script>

<style lang="scss" scoped>
@import './index.scss';
</style>