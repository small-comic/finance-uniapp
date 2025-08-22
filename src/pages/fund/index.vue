<template>
	<view class="page">
		<u-navbar title="基金" fixed></u-navbar>
		<view class="content">
			<u-cell-group>
				<u-cell v-for="f in funds" :key="f.code" :title="f.name" :label="f.code">
					<template #value>
						<u-tag :text="f.rate + '%'" :type="f.rate >= 0 ? 'success' : 'error'" plain></u-tag>
					</template>
				</u-cell>
			</u-cell-group>
		</view>
	</view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

interface FundItem { code: string; name: string; rate: number }
const funds = ref<FundItem[]>([
	{ code: '161725', name: '白酒指数', rate: 1.23 },
	{ code: '512880', name: '证券ETF', rate: -0.58 },
	{ code: '159915', name: '创业板ETF', rate: 0.86 }
])
</script>

<style lang="scss">
.page { min-height: 100vh; background-color: #f8f8f8; }
.content { padding: 16rpx; }
</style>


