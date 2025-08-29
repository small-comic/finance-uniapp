<template>
  <view class="page">
    <u-navbar title="首页" fixed></u-navbar>
	<!-- <text class="textSize">文字大小测试</text> -->
    <view class="content">
      <!-- 快捷入口 -->
      <QuickEntry 
        title="常用功能"
        subtitle="快速访问常用服务"
        :entries="quickEntries"
        layout="grid"
        :columns="4"
        @item-click="handleQuickEntryClick"
      />
      
      <!-- 理财产品卡片 -->
      <view class="product-section">
        <text class="section-title">推荐产品</text>
        <view class="product-grid">
          <ProductCard 
            v-for="product in products" 
            :key="product.id"
            :product="product"
            size="medium"
            @click="handleProductClick"
            @invest="handleProductInvest"
          />
        </view>
      </view>
      
      <!-- 原有的主题测试卡片 -->
      <ThemedCard size="medium" :shadow="true" class="test-card">
        <template #header>
          <text class="card-title">欢迎使用</text>
        </template>
        <view class="card-body">
          <text>首页内容</text>
          <button @click="increment">Count is: {{ count }}</button>
        </view>
        <template #footer>
          <text class="card-footer-text">更多功能敬请期待</text>
        </template>
      </ThemedCard>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue";

const count = ref(0);

// 快捷入口数据
const quickEntries = ref([
  {
    id: '1',
    name: '理财',
    icon: 'rmb-circle',
    url: '/pages/finance/index'
  },
  {
    id: '2',
    name: '基金',
    icon: 'integral',
    url: '/pages/fund/index'
  },
  {
    id: '3',
    name: '信用卡',
    icon: 'coupon',
    url: '/pages/credit/index'
  },
  {
    id: '4',
    name: '社保',
    icon: 'account',
    url: '/pages/social/index'
  },
  {
    id: '5',
    name: '个人中心',
    icon: 'user',
    url: '/pages/personalHome/index'
  },
  {
    id: '6',
    name: '主题设置',
    icon: 'setting',
    url: '/pages/theme/index'
  }
]);

// 理财产品数据
const products = ref([
  {
    id: '1',
    name: '稳健理财A',
    description: '低风险理财产品，收益稳定',
    apy: 3.2,
    minInvestment: 1000,
    term: '30天',
    risk: 'low' as const,
    status: 'available' as const,
    tag: '热销'
  },
  {
    id: '2',
    name: '成长基金B',
    description: '中等风险，专业管理团队',
    apy: 5.8,
    minInvestment: 5000,
    term: '1年',
    risk: 'medium' as const,
    status: 'available' as const
  },
  {
    id: '3',
    name: '激进理财C',
    description: '高收益高风险产品',
    apy: 8.5,
    minInvestment: 10000,
    term: '6个月',
    risk: 'high' as const,
    status: 'sold-out' as const
  }
]);

const increment = () => {
  count.value++;
  console.log('Count incremented:', count.value);
};

const handleQuickEntryClick = (item: any) => {
  console.log('Quick entry clicked:', item);
  if (item.url) {
	  console.log(222,item.url)
    // @ts-ignore
    uni.switchTab({ url: item.url });
  }
};

const handleProductClick = (product: any) => {
  console.log('Product clicked:', product);
  // @ts-ignore
  uni.showToast({
    title: `查看${product.name}`,
    icon: 'none'
  });
};

const handleProductInvest = (product: any) => {
  console.log('Product invest:', product);
  // @ts-ignore
  uni.showToast({
    title: `投资${product.name}`,
    icon: 'none'
  });
};

onMounted(() => {
  console.log('HomePage mounted');
});
</script>

<style lang="scss">
.view {
  min-height: 100vh;
  background-color: var(--color-background);
}
	
.textSize{
	font-size: clamp(12px,5vw,30px);
}
.content {
  padding: 16rpx;
  padding-top: 20rpx;
  display: flex;
  flex-direction: column;
  gap: 32rpx;
}

.product-section {
  .section-title {
    font-size: 36rpx;
    font-weight: bold;
    color: var(--color-text);
    margin-bottom: 24rpx;
    display: block;
  }
  
  .product-grid {
    display: flex;
    flex-direction: column;
    gap: 24rpx;
  }
}

.test-card {
  margin-top: 32rpx;
}

.card-title {
  font-size: 32rpx;
  font-weight: bold;
  color: var(--color-text);
}

.card-body {
  padding: 20rpx 0;
}

.card-footer-text {
  font-size: 24rpx;
  color: var(--color-text-secondary);
}
</style>