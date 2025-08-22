<template>
	<view class="page">

		<view class="content">
			<!-- 注意，如果需要兼容微信小程序，最好通过setRules方法设置rules规则 -->
			<up-form labelPosition="left" :model="loginForm" :rules="rules" ref="userForm" :labelWidth="80">
				<up-form-item label="登录名" prop="userInfo.name" :borderBottom="true" ref="item1">
					<up-input v-model="loginForm.userInfo.name" border="none" />
				</up-form-item>
				<up-form-item label="登录密码" prop="userInfo.password" :borderBottom="true" ref="item2">
					<up-input v-model="loginForm.userInfo.password" border="none" type="password" />
				</up-form-item>
				<up-form-item :borderBottom="false">
					<up-checkbox :customStyle="{marginBottom: '8px'}" label="同意用户协议与隐私条款" name="agree" usedAlone
						:labelSize="12" v-model:checked="aloneChecked" />
				</up-form-item>

				<!-- <up-button type="primary" shape="circle" color="#3c9cff">确定</up-button> -->
				<up-button type="primary" shape="circle" >确定</up-button>
				<!-- <up-button type="primary" shape="circle" :plain="true" text="注册" /> -->
				<up-icon name="order" />
			</up-form>
		</view>

	</view>
</template>

<script lang="ts" setup>
	import { ref, reactive, toRefs } from 'vue'

	const userForm = ref()
	const aloneChecked = ref(false)
	const state = reactive({
		showSex: false,
		loginForm: {
			userInfo: {
				name: '',
				password: ''
			},
		},
		rules: {
			'userInfo.name': {
				type: 'string',
				required: true,
				message: '请填写姓名',
				trigger: ['blur', 'change'],
			},
			'userInfo.password': {
				type: 'string',
				required: true,
				message: '请输入密码',
				trigger: ['blur', 'change'],
			},
		},
		radio: '',
		switchVal: false,
	})

	const { loginForm, rules } = toRefs(state)
</script>

<style lang="scss">
	.page {
		min-height: 100vh;
		background-color: #f8f8f8;
	}

	.content {
		padding: 16rpx;
	}
</style>