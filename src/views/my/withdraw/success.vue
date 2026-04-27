<template>
  <div class="withdraw-success-page">
    <navigation-bar
      pageName="提现申请"
      :is-show-back="true"
      :isBack="true"
      :isLine="false"
    >
      <template #nav-right>
        <div class="flex items-center gap-2">
          <span class="text-[#333] text-[15px] cursor-pointer">完成</span>
        </div>
      </template>
    </navigation-bar>


    <!-- 内容 -->
    <div class="content p-[10px]">
        <div class="success-header p-[10px] flex flex-col items-center justify-center">
            <span class="text-[#999] text-[15px] font-bold">提现金额</span>
            <span class="text-[#333] text-[30px] font-bold my-[10px]">¥1.00</span>
            <span class="text-[#999] text-[12px] opacity-60 mb-0.5">本页面不作为到账凭证</span>
            <span class="text-[#999] text-[12px] opacity-60 mb-0.5">实际到账状态以你的银行/支付宝/微信账户明细为准</span>
        </div>
        <div class="success-progress py-[15px] flex flex-col ">
            <span class="text-[#333] text-[14px] font-bold ">处理进度</span>
            <van-steps 
                :active="2" 
                direction="vertical" 
                finish-icon="checked"	
            >
                <van-step>
                    <template #finish-icon>
                        <img src="@/assets/images/my/newMy/success.png" alt="success" class="w-[20px] h-[20px]">
                    </template>
                    <div class="flex flex-col  justify-center">
                        <span class="text-[#333] text-[14px] font-bold mb-0.5">提现申请</span>
                        <span class="text-[#999] text-[10px] opacity-60">2025-12-17 10:00:00</span>
                    </div>
                </van-step>
                <van-step>
                    <template #finish-icon>
                        <img src="@/assets/images/my/newMy/success.png" alt="success" class="w-[20px] h-[20px]">
                    </template>
                    <div class="flex flex-col  justify-center">
                        <span class="text-[#333] text-[14px] font-bold mb-0.5">处理中</span>
                        <span class="text-[#999] text-[10px] opacity-60">2025-12-17 10:00:00</span>
                    </div>
                </van-step>
                <van-step>
                    <template #active-icon>
                        <img src="@/assets/images/my/newMy/success.png" alt="success" class="w-[20px] h-[20px]">
                    </template>
                    <div class="flex flex-col  justify-center">
                        <span class="text-[#333] text-[14px] font-bold mb-0.5">提现成功</span>
                        <span class="text-[#999] text-[10px] opacity-60">2025-12-17 10:00:00</span>
                    </div>
                </van-step>
            </van-steps>
        </div>
        <div class="success-footer flex flex-col justify-center mt-[20px]">
            <span class="text-[#333] text-[14px] font-bold opacity-60">到账账户</span>
            <span class="text-[#999] text-[12px] opacity-60 mt-[5px]">提现明细可在 【提现】 -右上角 【提现明细】里查看</span>
        </div>
    </div>
  </div>
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import { useRouter } from 'vue-router'


const activeStep = ref(3)
</script>


<style scoped lang="scss">
.withdraw-success-page {
    height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    background: #f5f5f5;

    .content {
        .success-progress {
            border-top: 1px solid #e5e5e5;
            border-bottom: 1px solid #e5e5e5;

            :deep(.van-steps) {
                background: none !important;
                .van-steps__items {
                    .van-step {
                        padding-bottom: 20px !important;
                        &:not(:last-child) {
                            .van-step__line {
                                width: 2px !important;
                            }
                        }
                        &:last-child {
                            padding-bottom: 0 !important;
                        }
                        .van-step__line {
                            background: #e5e5e5 !important;
                        }


                        &::after {
                            border: none !important;
                        }
                    }
                    
                }
            }
        }
    }
}
</style>