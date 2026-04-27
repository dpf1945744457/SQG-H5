<template>
  <div class="wallet-page">
    <navigation-bar pageName="我的钱包" is-back></navigation-bar>

    <!-- 内容 -->
    <div class="content p-[10px]">

        <div class="wallet-card p-[10px] rounded-[8px]">
            <div class="card-header flex items-end justify-between pb-[10px]">
                <div class="text-white flex flex-col items-start">
                    <span class="text-[12px] opacity-80 font-medium">心悦币</span>
                    <span class="text-[30px] font-medium leading-none">850</span>
                </div>
                <div class="bg-[#fff] rounded-[40px]
                    py-0.5 px-1 flex items-center gap-0.5 cursor-pointer active:opacity-80"
                    @click="router.push('/my/wallet/withdraw')"
                >
                    <img src="@/assets/images/my/newMy/withdraw.png" alt="" class="w-1.5 h-1.5 object-contain">
                    <span class="text-[#0D94FF] text-[12px] font-medium">我要提现</span>
                </div>
            </div>
            <div class="card-options flex items-center justify-between px-[20px] pt-[10px]">
                <div class="option-item flex flex-col items-center text-white" v-for="item in optionsArr" :key="item.id">
                    <span class="text-[12px] font-medium">{{ item.label }}</span>
                    <span class="text-[12px] font-medium opacity-50">{{ item.value }}</span>
                </div>
            </div>
        </div>


        <!-- 活动 -->
        <div class="activity bg-[#fff] rounded-[8px] p-[6px] flex items-center">
            <span class="font-bold text-[14px]">活动</span>
            <span class="text-[10px] opacity-50 ml-[6px]">暂无数据</span>
        </div>
    </div>
  </div>
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import { useRouter } from 'vue-router'


const router = useRouter()


const optionsArr = ref([
    {
        id: 1,
        label: '积分',
        value: 450
    },
    {
        id: 2,
        label: '返现',
        value: 0
    },
    {
        id: 3,
        label: '优惠券',
        value: 0
    },
    {
        id: 4,
        label: '银行卡',
        value: 0
    }
])
</script>


<style scoped lang="scss">
.wallet-page {
    height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    background: #f5f5f5;

    .content {
        .wallet-card {
            overflow: hidden;
            margin-bottom: 10px;
            box-shadow: 0 4px 12px rgba(93, 173, 226, 0.3);
            background: linear-gradient(135deg, #4A9FF5 0%, #5DB3F7 50%, #6EC4FA 100%);

            .card-header {
                border-bottom: 1px solid rgba(255, 255, 255, 0.4);
            }
        }
    }
}
</style>