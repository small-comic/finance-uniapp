# ProductCard 和 QuickEntry 组件使用指南

## ProductCard 组件

### 功能特性

- 显示理财产品信息
- 支持风险等级展示
- 支持多种状态（可投资、已售罄、即将推出）
- 支持产品标签和图片
- 响应式设计
- 主题支持

### 基本用法

```vue
<template>
  <ProductCard 
    :product="productData"
    size="medium"
    :featured="true"
    @click="handleClick"
    @invest="handleInvest"
  />
</template>

<script setup>
const productData = {
  id: '1',
  name: '稳健理财A',
  description: '低风险理财产品，收益稳定',
  apy: 3.2,
  minInvestment: 1000,
  term: '30天',
  risk: 'low', // 'low' | 'medium' | 'high'
  status: 'available', // 'available' | 'sold-out' | 'coming-soon'
  image: '/static/product1.jpg',
  tag: '热销'
};

const handleClick = (product) => {
  console.log('Product clicked:', product);
};

const handleInvest = (product) => {
  console.log('Invest clicked:', product);
};
</script>
```

### Props

- `product`: ProductInfo - 产品信息对象
- `size`: 'small' | 'medium' | 'large' - 组件大小
- `featured`: boolean - 是否为特色产品

### Events

- `click`: 点击产品卡片时触发
- `invest`: 点击投资按钮时触发

## QuickEntry 组件

### 功能特性

- 多种布局模式（网格、水平滚动、垂直列表）
- 支持图标和徽章
- 支持禁用状态
- 自动路由跳转
- 响应式设计

### 基本用法

```vue
<template>
  <!-- 网格布局 -->
  <QuickEntry 
    title="常用功能"
    subtitle="快速访问常用服务"
    :entries="gridEntries"
    layout="grid"
    :columns="4"
    @item-click="handleItemClick"
  />
  
  <!-- 水平滚动 -->
  <QuickEntry 
    :entries="scrollEntries"
    layout="horizontal"
    @item-click="handleItemClick"
  />
  
  <!-- 垂直列表 -->
  <QuickEntry 
    :entries="listEntries"
    layout="vertical"
    @item-click="handleItemClick"
  />
</template>

<script setup>
const gridEntries = [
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
    url: '/pages/fund/index',
    badge: 'NEW'
  },
  {
    id: '3',
    name: '维护中',
    icon: 'setting',
    disabled: true
  }
];

const handleItemClick = (item) => {
  console.log('Entry clicked:', item);
};
</script>
```

### Props

- `entries`: EntryItem[] - 入口项数组
- `title`: string - 标题
- `subtitle`: string - 副标题
- `layout`: 'grid' | 'horizontal' | 'vertical' - 布局模式
- `columns`: 2 | 3 | 4 | 5 - 网格列数（仅在grid布局下有效）
- `iconSize`: number | string - 图标大小

### EntryItem 接口

```typescript
interface EntryItem {
  id: string;
  name: string;
  desc?: string;
  icon: string;
  iconColor?: string;
  url?: string;
  badge?: string | number;
  disabled?: boolean;
  action?: () => void;
}
```

### Events

- `itemClick`: 点击入口项时触发

## 在页面中使用

由于组件已经通过 easycom 自动注册，可以直接在任何页面中使用：

```vue
<template>
  <view class="page">
    <!-- 快捷入口 -->
    <QuickEntry :entries="quickEntries" />
    
    <!-- 产品列表 -->
    <ProductCard 
      v-for="product in products" 
      :key="product.id"
      :product="product"
    />
  </view>
</template>
```

## 主题支持

两个组件都支持项目的主题系统，会自动使用 CSS 变量：

- `--color-primary`
- `--color-surface`
- `--color-text`
- `--color-text-secondary`
- `--color-border`
- 等等

## 注意事项

1. 确保在 pages.json 中正确配置了 easycom
2. 组件使用了 uview-plus 的图标和按钮，确保已正确引入
3. 产品图片需要放在 static 目录下或使用网络地址
4. 组件已适配多端，在H5和小程序中都能正常使用