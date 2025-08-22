<template>
  <view class="page">
    <u-navbar title="我的" fixed></u-navbar>
    <view class="content">
      <text>首页</text>
       <button @click="increment">Count is: {{ count }}</button>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref,onMounted } from "vue";
const count = ref(0)
// function increment() {
//   count.value++
//  console.log(ref,'====ref====');

// }
const increment = () => {
  count.value++;
  console.log('Count incremented:', count.value);
};
onMounted(() => {

})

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
