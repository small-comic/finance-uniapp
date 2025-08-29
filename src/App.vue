<!--
 * @Author: 璐璐 wanglujing0520@126.com
 * @Date: 2025-08-20 16:26:26
-->
<script setup>
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app';
import { useTheme } from '@/pages/theme/useTheme';

const { initTheme } = useTheme();

onLaunch(() => {
  console.log('App Launch');
  initTheme();
});

onShow(() => {
  console.log('App Show');
});

onHide(() => {
  console.log('App Hide');
});
</script>

<style lang="scss">
	@import '../node_modules/uview-plus/theme.scss';
	/* 引入全局主题样式 */
	// @import '@/common/theme.css';
</style>