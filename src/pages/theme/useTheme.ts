import { ref, computed } from 'vue';
import { themes } from './themeConfig';
import { ThemeKey } from '../../utils/theme';

export function useTheme() {
  // 从缓存中获取主题配置
  const getStoredTheme = (): ThemeKey => {
    try {
		// 默认展示light
      return uni.getStorageSync('theme') || 'light';
    } catch (e) {
      return 'light';
    }
  };
  // 将主题配置存到缓存中
  const setStoredTheme = (theme: ThemeKey) => {
    try {
      uni.setStorageSync('theme', theme);
    } catch (e) {
      console.error('Failed to save theme:', e);
    }
  };
  
  const storedTheme = ref<ThemeKey>(getStoredTheme());
  const isSystemTheme = ref(false);

  // 当前主题
  const currentTheme = computed<ThemeKey>({
    get: () => storedTheme.value,
    set: (value) => {
      storedTheme.value = value;
      setStoredTheme(value);
      isSystemTheme.value = false;
      applyTheme(value);
    }
  });

  // 应用主题到 CSS 变量
  const applyTheme = (themeKey: ThemeKey) => {
    const theme = themes[themeKey as keyof typeof themes];
    const root = document.documentElement;
    
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    
    // 设置 data-theme 属性
    root.setAttribute('data-theme', themeKey);
  };

  // 检测系统主题
  const detectSystemTheme = () => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      return mediaQuery.matches ? 'dark' : 'light';
    }
    return 'light';
  };

  // 使用系统主题
  const useSystemTheme = () => {
    const systemTheme = detectSystemTheme();
    isSystemTheme.value = true;
    applyTheme(systemTheme);
  };

  // 切换主题
  const toggleTheme = () => {
    const themeKeys = Object.keys(themes) as ThemeKey[];
    const currentIndex = themeKeys.indexOf(currentTheme.value);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    currentTheme.value = themeKeys[nextIndex];
  };

  // 初始化主题
  const initTheme = () => {
    applyTheme(currentTheme.value);
    
    // 监听系统主题变化
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addEventListener('change', (e) => {
        if (isSystemTheme.value) {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      });
    }
  };


  // 主题信息
const themeInfo = computed(() => themes[currentTheme.value as keyof typeof themes]);

  return {
    currentTheme,
    themeInfo,
    isSystemTheme,
    toggleTheme,
    useSystemTheme,
    initTheme,
    applyTheme
  };
}