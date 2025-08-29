<template>
  <view class="theme-page">
    <view class="header">
      <text class="title">主题设置</text>
      <text class="subtitle">当前主题: {{ themeInfo.name }}</text>
    </view>

    <view class="theme-grid">
      <view 
        v-for="(theme, key) in themeOptions" 
        :key="key"
        class="theme-item"
        :class="{ active: currentTheme === key }"
        @click="selectTheme(key as ThemeKey)"
      >
        <view class="theme-preview" :style="getPreviewStyle(theme.colors)">
          <view class="preview-primary"></view>
          <view class="preview-secondary"></view>
        </view>
        <text class="theme-name">{{ theme.name }}</text>
      </view>
    </view>

    <view class="action-buttons">
      <button class="btn secondary" @click="useSystemTheme">
        {{ isSystemTheme ? '使用系统主题中' : '使用系统主题' }}
      </button>
      <button class="btn primary" @click="toggleTheme">
        切换主题
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { useTheme } from './useTheme';
import { themes  } from './themeConfig';
import {ThemeKey} from "../../utils/theme"
import { computed } from 'vue';

const { 	
  currentTheme, 
  themeInfo, 
  isSystemTheme, 
  toggleTheme, 
  useSystemTheme,
  applyTheme 
} = useTheme();

const themeOptions = computed(() => themes);

const selectTheme = (themeKey: ThemeKey) => {
  applyTheme(themeKey);
};

const getPreviewStyle = (colors: any) => ({
  backgroundColor: colors.background,
  borderColor: colors.border
});
</script>
<style>
	@import url(./index.scss);
</style>