<template>
	<page class="page">
		<view class="topHeader">
			<view>
				<u-button @click="goToTheme">主题</u-button>
			</view>
		</view>
	</page>
</template>

<script lang="ts" setup>
	import { ref, reactive, toRefs } from 'vue'
const goToTheme = ()=> {
	console.log(1111)
	uni.navigateTo({
		url: '/pages/theme/index'
	})
}
	
</script>

<style lang="scss">
	@import "./index.scss"
</style>