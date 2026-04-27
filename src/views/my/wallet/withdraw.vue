<template>
  <div class="my-wallet-withdraw">
    <!-- 导航栏 -->
    <navigation-bar
      pageName="钱包提现"
      :is-show-back="true"
      :isBack="true"
      :isLine="false"
    >
      <template #nav-right>
        <div class="flex items-center gap-2">
          <span class="text-[#333] text-[15px] cursor-pointer" >提现规则</span>
        </div>
      </template>
    </navigation-bar>


    <!-- 内容 -->
    <div class="content p-[10px]">
        <div class="wallet-card p-[10px] rounded-[8px]">
            <div class="card-header flex items-end justify-between pt-[10px]">
                <div class="text-white flex flex-col items-start">
                    <div class="text-[12px] opacity-80 font-medium">心悦币</div>
                    <div class="text-[30px] font-medium leading-none flex items-baseline">
                        <span>850</span>
                        <span class="text-[12px] ml-[10px] text-[#FFFFFF] opacity-60">(约10元)</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="withdraw-price px-[10px] py-[15px] rounded-[8px] bg-[#fff] flex flex-col items-start text-[14px]">
            <div class="font-bold opacity-80">提现金额</div>
            <div class="my-[5px] w-full flex items-baseline  pb-0.5"
                style="border-bottom: 0.5px solid #e5e5e5;"
            >
                <span class="text-[12px]">￥</span>
                <van-field
                    v-model="priceValue"
                    clearable
                    type="number"
                    size="large"
                    placeholder="请输入提现金额"
                >
                    <template #button>
                        <span class="text-[#0D94FF] text-[12px]">全部提现</span>
                    </template>
                </van-field>
            </div>
            <div class="text-[#999] text-[12px] opacity-80">实际到账：200元</div>
        </div>

        <div class="withdraw-account p-[10px] rounded-[8px] bg-[#fff] text-[14px] opacity-80 flex items-center justify-between mt-[10px]">
            <span>提现到我的账户</span>
            <van-icon name="arrow" color="#999" />
        </div>

        <div class="bg-[#1E7FF0] text-[#fff] text-[14px] text-center rounded-lg w-full py-[10px] mt-[20px]">
            申请提现
        </div>
    </div>
  </div>
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import { ref } from 'vue'
import { useRouter } from 'vue-router'


const priceValue = ref(200)
</script>


<style scoped lang="scss">
.my-wallet-withdraw {

    .content {
        .wallet-card {
            overflow: hidden;
            margin-bottom: 10px;
            box-shadow: 0 4px 12px rgba(93, 173, 226, 0.3);
            background: linear-gradient(135deg, #4A9FF5 0%, #5DB3F7 50%, #6EC4FA 100%);
        }

        .withdraw-price {
            :deep(.van-field) {
                width: 100%;
                display: flex;
                flex-direction: column;
                padding: 0 !important;
            }
        }
    }
}
</style>