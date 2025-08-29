<template>
  <view class="product-card" :class="[size, { 'is-featured': featured }]" @click="handleClick">
    <view class="product-image" v-if="product.image">
      <image :src="product.image" mode="aspectFill" />
      <view v-if="product.tag" class="product-tag">{{ product.tag }}</view>
    </view>
    
    <view class="product-content">
      <view class="product-header">
        <text class="product-name">{{ product.name }}</text>
        <view v-if="product.risk" class="risk-level" :class="`risk-${product.risk}`">
          {{ getRiskText(product.risk) }}
        </view>
      </view>
      
      <text class="product-desc">{{ product.description }}</text>
      
      <view class="product-metrics">
        <view class="metric-item">
          <text class="metric-label">预期年化</text>
          <text class="metric-value">{{ product.apy }}%</text>
        </view>
        <view class="metric-item" v-if="product.minInvestment">
          <text class="metric-label">起投金额</text>
          <text class="metric-value">{{ formatAmount(product.minInvestment) }}</text>
        </view>
        <view class="metric-item" v-if="product.term">
          <text class="metric-label">投资期限</text>
          <text class="metric-value">{{ product.term }}</text>
        </view>
      </view>
      
      <view class="product-footer">
        <view class="product-status">
          <text :class="`status-${product.status}`">{{ getStatusText(product.status) }}</text>
        </view>
        <view class="product-actions">
          <up-button 
            type="primary" 
            size="small" 
            :disabled="product.status !== 'available'"
            @click.stop="handleInvest"
          >
            {{ product.status === 'available' ? '立即投资' : '暂不可投' }}
          </up-button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
interface ProductInfo {
  id: string;
  name: string;
  description: string;
  apy: number;
  minInvestment?: number;
  term?: string;
  risk: 'low' | 'medium' | 'high';
  status: 'available' | 'sold-out' | 'coming-soon';
  image?: string;
  tag?: string;
}

interface Props {
  product: ProductInfo;
  size?: 'small' | 'medium' | 'large';
  featured?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  size: 'medium',
  featured: false
});

const emit = defineEmits<{
  click: [product: ProductInfo];
  invest: [product: ProductInfo];
}>();

const getRiskText = (risk: string) => {
  const riskMap = {
    low: '低风险',
    medium: '中风险',
    high: '高风险'
  };
  return riskMap[risk as keyof typeof riskMap] || '未知';
};

const getStatusText = (status: string) => {
  const statusMap = {
    available: '可投资',
    'sold-out': '已售罄',
    'coming-soon': '即将推出'
  };
  return statusMap[status as keyof typeof statusMap] || '未知';
};

const formatAmount = (amount: number) => {
  if (amount >= 10000) {
    return `${(amount / 10000).toFixed(1)}万`;
  }
  return `${amount}元`;
};

const handleClick = () => {
  emit('click', props.product);
};

const handleInvest = () => {
  emit('invest', props.product);
};
</script>

<style lang="scss" scoped>
@import './index.scss';
</style>