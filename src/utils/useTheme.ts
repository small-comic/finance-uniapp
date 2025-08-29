import {  computed, onMounted, watch } from 'vue';
import { useStorage, usePreferredDark } from '@vueuse/core';

export function useTheme() {
  // 1. 检测系统深色偏好
  const isSystemDark = usePreferredDark();
  
  // 2. 存储用户选择的主题
  const storedTheme = useStorage<'light' | 'dark' | 'auto'>('theme', 'auto');
  
  // 3. 计算当前实际主题
  const currentTheme = computed(() => {
    if (storedTheme.value === 'auto') {
      return isSystemDark.value ? 'dark' : 'light';
    }
    return storedTheme.value;
  });
  
  // 4. 是否是自动模式
  const isAutoMode = computed(() => storedTheme.value === 'auto');
  
  // 5. 应用主题到页面
  const applyTheme = (theme: 'light' | 'dark') => {
    const root = document.documentElement;
    
    if (theme === 'dark') {
      root.style.setProperty('--color-background', '#000000');
      root.style.setProperty('--color-text', '#ffffff');
      root.style.setProperty('--color-primary', '#0A84FF');
      root.style.setProperty('--color-surface', '#1C1C1E');
      root.style.setProperty('--color-border', '#38383A');
    } else {
      root.style.setProperty('--color-background', '#FFFFFF');
      root.style.setProperty('--color-text', '#000000');
      root.style.setProperty('--color-primary', '#007AFF');
      root.style.setProperty('--color-surface', '#F2F2F7');
      root.style.setProperty('--color-border', '#C6C6C8');
    }
    
    root.setAttribute('data-theme', theme);
  };
  
  // 6. 切换主题
  const toggleTheme = () => {
    if (storedTheme.value === 'auto') {
      storedTheme.value = isSystemDark.value ? 'light' : 'dark';
    } else if (storedTheme.value === 'light') {
      storedTheme.value = 'dark';
    } else {
      storedTheme.value = 'auto';
    }
  };
  
  // 7. 设置特定主题
  const setTheme = (theme: 'light' | 'dark' | 'auto') => {
    storedTheme.value = theme;
  };
  
  // 8. 监听系统主题变化
  watch(isSystemDark, (newValue) => {
    if (storedTheme.value === 'auto') {
      applyTheme(newValue ? 'dark' : 'light');
    }
  });
  
  // 9. 监听存储主题变化
  watch(currentTheme, (newTheme) => {
    applyTheme(newTheme);
  });
  
  // 10. 初始化
  onMounted(() => {
    applyTheme(currentTheme.value);
  });
  
  return {
    // 状态
    currentTheme,
    isAutoMode,
    isSystemDark,
    
    // 方法
    toggleTheme,
    setTheme,
    
    // 计算属性
    isDark: computed(() => currentTheme.value === 'dark'),
    isLight: computed(() => currentTheme.value === 'light')
  };
}