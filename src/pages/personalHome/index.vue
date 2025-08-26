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

				<up-button type="primary" shape="circle" @click="handelLogin" color="#3c9cff">登录</up-button>
				<up-button class="register_btn" type="primary" shape="circle" :plain="true" text="注册" />
				
				<up-toast ref="uToastRef"></up-toast>
			</up-form>
		</view>

	</view>
</template>

<script lang="ts" setup>
	import { ref, reactive, toRefs } from 'vue'

	const userForm = ref(null)
	const aloneChecked = ref(false)
	// 创建响应式数据  
	const show = ref(true);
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
	const uToastRef = ref(null)
	const handelLogin = () => {
		 userForm.value.validate().then(valid => {  
		    if (!valid) {  
			  uni.$u.toast('校验失败')
		    }  
		  }).catch(() => {  
		    // 处理验证错误  
		    uni.$u.toast('校验失败')
		  });  
		// uToastRef.value.show({
		// 	type: 'error',
		// icon: false,
		// title: '失败主题',
		// message: "一弦一柱思华年",
		// iconUrl: 'https://uview-plus.jiangruyi.com/resources/toast/error.png',
		// });
	}
</script>

<style lang="scss">
	@import "./index.scss"
</style>