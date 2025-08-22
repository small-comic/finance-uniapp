<template>
	<view class="page">
		<u-navbar title="信用卡" fixed></u-navbar>
		<view class="content">
			<u-cell-group>
				<u-cell title="还款提醒" is-link @click="openReminder" />
				<u-cell title="账单分期" is-link />
				<u-cell title="权益中心" is-link />
			</u-cell-group>
			<u-modal :show="show" title="设置还款提醒" show-cancel-button @confirm="show=false" @cancel="show=false">
				<view style="padding: 20rpx;">
					<u-input v-model="day" type="number" placeholder="每月几号提醒"></u-input>
				</view>
			</u-modal>
		</view>
	</view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
const show = ref(false)
const day = ref<number | null>(10)
const openReminder = () => { show.value = true }
</script>

<style lang="scss">
.page { min-height: 100vh; background-color: #f8f8f8; }
.content { padding: 16rpx; }
</style>


