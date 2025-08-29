<template>
 <view class="page">
		<u-navbar title="理财" fixed></u-navbar>
		<view class="content">
			<u-grid :col="2" :border="false">
				<u-grid-item v-for="item in products" :key="item.id">
					<u-card :title="item.name" :sub-title="item.desc">
						<view>预期年化：{{ item.apy }}%</view>
					</u-card>
				</u-grid-item>
			</u-grid>
		</view>
	</view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

interface ProductItem { id: string; name: string; desc: string; apy: number }

const products = ref<ProductItem[]>([
	{ id: '1', name: '稳健理财A', desc: '低风险', apy: 3.2 },
	{ id: '2', name: '稳健理财B', desc: '低风险', apy: 3.8 },
	{ id: '3', name: '进取理财', desc: '中风险', apy: 5.6 },
	{ id: '4', name: '激进理财', desc: '高风险', apy: 8.1 }
])
</script>

<style lang="scss">
// .page { min-height: 100vh; background-color: #f8f8f8; }
.content { padding: 16rpx; }
</style>


