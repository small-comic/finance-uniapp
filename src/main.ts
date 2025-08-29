import { createSSRApp } from 'vue'
import App from './App.vue'
import uviewPlus from 'uview-plus'
import { vTheme } from './directives/themeDirective'

export function createApp() {
	const app = createSSRApp(App)
	app.use(uviewPlus)
	// 注册主题指令
	app.directive('theme', vTheme);
	return {
		app,
	}
}