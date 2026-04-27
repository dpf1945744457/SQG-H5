<template>
  <div class="points-withdraw-page">
    <!-- 导航栏 -->
    <navigation-bar
      pageName="积分换心悦币"
      :is-show-back="true"
      :isBack="true"
      :isLine="false"
    >
      <template #nav-right>
        <div class="flex items-center gap-2">
          <span class="text-[#333] text-[15px] cursor-pointer" @click="router.push('/points/rules')">规则</span>
        </div>
      </template>
    </navigation-bar>


    <!-- 内容 -->
    <div class="content p-[10px]">
      <div class="rounded-[8px] bg-[#fff]">
        <van-field 
        v-model="exchangeValue" 
        label="兑换积分总数" 
        placeholder="请输入兑换积分" 
        type="number"
        input-align="right" 
        class="rounded-[8px]"
        />
      </div>
      <div class="flex items-center justify-between text-[10px] mt-[10px] mb-[30px]">
        <div class="flex-l">
          <span class="text-[#999]">积分心悦币比例：</span>
          <span class="text-[#59b4fb]">10000:1</span>
        </div>
        <div class="flex-r">
          <span class="text-[#999]">兑换可得心悦币：</span>
          <span class="text-[#59b4fb]">{{ exchangeCoin }}</span>
        </div>
      </div>
      <div class="bg-[#1E7FF0] text-[#fff] text-[14px] text-center rounded-lg w-full py-[10px]">
        申请兑换
      </div>
    </div>
  </div>
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()


const exchangeValue = ref(450)
const exchangeCoin = computed(() => {
  const val = Number(exchangeValue.value)
  if (!val || val <= 0) return '0'
  return (val / 10000).toFixed(3) // 保留 3 位小数
})
</script>


<style scoped lang="scss">
.points-withdraw-page {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  .content {

  }
}
</style>