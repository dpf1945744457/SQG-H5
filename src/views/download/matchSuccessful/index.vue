<template>
  <div class=" w-full h-full min-h-screen bg-white flex flex-col overflow-y-auto">
    <NavigationBar pageName="匹配成功" :navBarStyle="{
      backgroundColor: 'transparent',
      borderBottom: 'none',
    }">
    </NavigationBar>
    <!-- 内容区域 -->
    <div class="content flex-1 w-full">
      <div class="successful-bg h-[222px]"></div>
      <div class="card-icon mt-[-66px] flex justify-between py-[12px] px-[20px] mx-[14px]">
        <div class=" flex justify-center items-center ">
          <img class="w-[14px] h-[14px]" src="@/assets/images/download/gift-icon.png" alt="">
          <span class="ml-[4px] text-[12px] text-[#333333] font-medium">送开卡礼品</span>
        </div>
        <div class=" flex justify-center items-center">
          <img class="w-[14px] h-[14px]" src="@/assets/images/download/points-center.png" alt="">
          <span class="ml-[4px] text-[12px] text-[#333333] font-medium">赠送20,000</span>
        </div>
        <div class="flex justify-center items-center">
          <img class="w-[14px] h-[14px]" src="@/assets/images/download/exchange-icon.png" alt="">
          <span class="ml-[4px] text-[12px] text-[#333333] font-medium">积分可兑换礼品</span>
        </div>
      </div>
      <div class=" bg-white rounded-[20px] mt-[-1px]   px-[14px] pt-[20px] pb-[50px]">
        <div class=" text-[16px] font-medium text-[#333333]">提现金额</div>
        <div class="amount-row flex items-center justify-between ">
          <div class=" flex items-center py-[12px]">
            <span class=" font-medium text-[20px] text-[#333333] mr-[6px] leading-[28px] text-center">¥</span>
            <span class=" font-medium text-[14px] text-[#333333] leading-[28px] ">{{
              formatAmount(withdrawAmount) }}</span>
          </div>
          <div class="allWithdraw font-medium text-[12px] px-[8px] py-[4px] rounded-[30px] leading-[18px]"
            @click="handleAllWithdraw">
            全部提现</div>
        </div>

        <div class=" mt-[16px] grid grid-cols-3 gap-[14px]">
          <div v-for="item in amountOptions" :key="item"
            class="amount-item h-[33px] rounded-[6px] bg-[#F5F5F5] text-[#3f3f46] text-[12px] flex items-center justify-center"
            :class="{ active: Number(withdrawAmount) === item }" @click="withdrawAmount = item">
            ¥ {{ formatAmount(item) }}
          </div>
        </div>

        <div class="section-title mt-[16px] text-[16px] font-medium text-[#333333]">提现方式</div>
        <div class=" mt-[16px]">
          <div v-for="item in withdrawMethodOptions" :key="item.value"
            class="h-[26px] flex items-center justify-between mb-[16px]" @click="selectedWithdrawMethod = item.value">
            <div class="flex items-center ">
              <img class="w-[26px] h-[26px] mr-[8px]" :src="item.img" alt="">
              <span class=" font-medium text-[14px] text-[#333333]">{{ item.label }}</span>
            </div>
            <div class="method-check  w-[16px] h-[16px]  rounded-full flex items-center justify-center text-transparent"
              :class="{ active: selectedWithdrawMethod === item.value }">
              <van-icon name="success" size="10" />
            </div>
          </div>
        </div>
        <div class="line-bottom" :class="isiOS ? 'mt-[27px]' : 'mt-[67px]'"></div>
        <van-button round block color="#0059FF" class="download-btn mt-[10px]" @click="onDownloadHandle">
            下载APP领取额度
        </van-button>
      </div>
    </div>
    <WxMask ref="wxMaskRef" />
  </div>
</template>


<script setup>
import WxMask from '../components/WxMask'
import NavigationBar from '@/components/NavigationBar'
import { ref, onMounted } from "vue"
import { useRoute, useRouter } from 'vue-router'
import wxIcon from '@/assets/images/download/before/wx-icon.png'
import bankCardIcon from '@/assets/images/download/before/bankCard-icon.png'
import onDownload from '@/utils/downloadApp'
import { Toast } from 'vant'
const { proxy } = getCurrentInstance()

const isiOS = proxy.$global.isiOS

// 路由---------------------------------------
const route = useRoute()
const router = useRouter()
const isMiniProgram = proxy.$global.isMiniProgram
// 体现金额与方式--------------------------------
const amountOptions = [2000, 5000, 10000]
const withdrawAmount = ref(amountOptions[0])
const withdrawMethodOptions = [
  { label: '微信', value: 'wechat', img: wxIcon },
  { label: '银行卡', value: 'bank', img: bankCardIcon }
]
const selectedWithdrawMethod = ref('wechat')
const handleAllWithdraw = () => {
  Toast('请点击下方领取额度按钮提现')
}
const formatAmount = (value) => Number(value || 0).toLocaleString('zh-CN')

// 下载---------------------------------------------------
const wxMaskRef = ref(null)
const onDownloadHandle = () => {
  if (isMiniProgram) {
    wxMaskRef.value.showMask()
    return
  }
  const isOfficial = route.meta.isOfficial
  onDownload('', isOfficial)
}

onMounted(() => {


})
</script>


<style scoped lang="scss">
.content {


  .successful-bg {
    background: url("@/assets/images/download/matchSuccessful-bg.png") no-repeat;
    background-size: 100% 100%;
  }

  .card-icon {
    background: url("@/assets/images/download/icon-bg.png") no-repeat;
    background-size: 100% 100%;
  }

  .amount-row {
    border-bottom: 1px solid rgba(51, 51, 51, 0.1);
  }

  .allWithdraw {
    border: 1px solid rgba(51, 51, 51, 0.1);
  }

  .amount-item {
    &.active {
      background: #1b5cff;
      color: #fff;
      box-shadow: 0 4px 10px rgba(27, 92, 255, 0.35);
    }
  }

  .method-check {
    border: 1px solid #d1d5db;

    &.active {
      background: #0059ff;
      border-color: #0059ff;
      color: #fff;
    }
  }

  .line-bottom {
    border: 1px solid rgba(51, 51, 51, 0.1);
  }
}
</style>