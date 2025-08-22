<template>
  <view class="page">
    <view class="grid">
      <u-grid :col="2" :border="false">
        <u-grid-item @click="go('/pages/homePage/index')">
          <u-icon name="home" size="48"></u-icon>
          <text>首页</text>
        </u-grid-item>
        <u-grid-item @click="go('/pages/finance/index')">
          <u-icon name="rmb-circle" size="48"></u-icon>
          <text>理财</text>
        </u-grid-item>
        <!-- <u-grid-item @click="go('/pages/fund/index')">
					<u-icon name="integral" size="48"></u-icon>
					<text>基金</text>
				</u-grid-item> -->
        <u-grid-item @click="go('/pages/social/index')">
          <u-icon name="account" size="48"></u-icon>
          <text>社保</text>
        </u-grid-item>
        <u-grid-item @click="go('/pages/credit/index')">
          <u-icon name="coupon" size="48"></u-icon>
          <text>信用卡</text>
        </u-grid-item>
				<u-grid-item @click="go('/pages/personalHome/index')">
					<u-icon name="user" size="48"></u-icon>
					<text>我的</text>
				</u-grid-item>
      </u-grid>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref } from "vue";
const footerNav = ref([
  { icon: "home", text: "首页", url: "/pages/index/index" },
  { icon: "finance", text: "理财", url: "/pages/finance/index" },
  { icon: "fund", text: "基金", url: "/pages/fund/index" },
  { icon: "social", text: "社保", url: "/pages/social/index" },
  { icon: "credit", text: "信用卡", url: "/pages/credit/index" },
]);
const go = (url: string) => {
  // @ts-ignore
  uni.switchTab({ url });
};
</script>

<style lang="scss">
.page {
  min-height: 100vh;
  background-color: #f8f8f8;
}
.grid {
  padding: 24rpx;
}
</style>
