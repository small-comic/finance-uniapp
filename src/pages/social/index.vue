<template>
	<view class="page">
		<u-navbar title="社保" fixed></u-navbar>
		<view class="content">
			<u-form>
				<u-form-item label="地区">
					<u-input v-model="city" placeholder="请选择或输入城市"></u-input>
				</u-form-item>
				<u-form-item label="缴纳基数">
					<u-input v-model.number="base" type="number" placeholder="输入缴纳基数"></u-input>
				</u-form-item>
			</u-form>
			<u-button type="primary" @click="calc">计算</u-button>
			<view v-if="result" class="mt">
				<u-alert :title="'个人缴纳：' + result.personal + ' 元 / 月'" type="info" />
				<u-alert :title="'公司缴纳：' + result.company + ' 元 / 月'" type="info" />
			</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const city = ref('')
const base = ref<number | null>(5000)
const result = ref<{ personal: number; company: number } | null>(null)

const calc = () => {
	const b = base.value || 0
	// 示例：养老8%/20% + 医疗2%/10% + 失业0.5%/1%
	const personal = +(b * (0.08 + 0.02 + 0.005)).toFixed(2)
	const company = +(b * (0.20 + 0.10 + 0.01)).toFixed(2)
	result.value = { personal, company }
}
</script>

<style lang="scss">
.page { min-height: 100vh; background-color: #f8f8f8; }
.content { padding: 16rpx; }
.mt { margin-top: 20rpx; }
</style>


