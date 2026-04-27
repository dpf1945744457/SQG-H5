<template>
  <div class="my-withdraw-page h-screen min-h-screen overflow-auto flex flex-col">
    <!-- 导航栏 -->
    <navigation-bar
      pageName="提现"
      :is-show-back="true"
      :isBack="true"
      :isLine="false"
      :navBarStyle="{
        backgroundImage: `url('@/assets/images/points/bg.png')`,
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
        zIndex: 9
      }"
    >
    </navigation-bar>

    <div class="content p-[10px]">
        <div class="withdraw-header relative py-[10px]">
            <div class="header-left flex flex-col items-start pl-[10px]">
                <div class="text-[12px] opacity-80 font-medium">心悦币</div>
                <div class="text-[30px] font-medium leading-none flex items-baseline">
                    <span>8500</span>
                    <span class="text-[12px] ml-[10px] opacity-60">(约85元)</span>
                </div>
            </div>
            <div class="header-right absolute top-0 right-[-15px] flex flex-col items-center gap-1 text-[12px]">
                <div class="bg-white/80 py-[5px] px-[20px] opacity-80
                    rounded-tl-[40px] rounded-bl-[40px] leading-[1.2]"
                >
                    提现明细
                </div>
                <div class="bg-white/80 py-[5px] px-[20px] opacity-80
                    rounded-tl-[40px] rounded-bl-[40px] leading-[1.2]"
                >
                    规则说明
                </div>
            </div>
        </div>

        <div class="withdraw-price bg-white rounded-[8px] p-[10px] mt-[10px]">
            <div class="price-tip flex flex-col items-start mb-1">
                <span class="font-bold text-[14px]">提现金额</span>
                <span class="text-[10px] opacity-60 mt-1">100心悦币约等于1元</span>
            </div>
            <ul class="price-options grid grid-cols-3 gap-1">
                <li 
                    class="option flex flex-col items-center justify-center rounded-[8px] py-[10px] box-border
                            border border-transparent cursor-pointer"
                    :class="selectPriceOption === item.id
                        ? 'bg-[#EAF6FF] border-[#0D94FF]'
                        : 'bg-[#F6F6F6]'"
                    v-for="item in priceOptionsArr"
                    :key="item.id"
                    @click="selectPriceOption = item.id"
                >
                    <div class="flex items-center justify-center text-[16px]">
                        <img src="@/assets/images/points/gold.png" class="w-1.5 h-1.5 object-contain" alt="">
                        <div><span class="text-[12px] opacity-60">¥</span>{{ item.price }}</div>
                    </div>
                    <div class="text-[12px] opacity-60">
                        <span>{{ item.coin }}币</span>
                    </div>
                </li>
            </ul>
        </div>

        <!-- 提现方式选择 -->
        <div class="withdraw-method  rounded-[8px] p-[10px] mt-[10px] text-[14px]">
            <van-radio-group v-model="selectedWithdrawMethod" direction="vertical" shape="square">
                <div class="withdraw-account bg-white rounded-[8px] p-[10px] mx-[-10px]">
                    <div class="title font-bold mb-1">提现到我的账户</div>

                    <template v-for="item in accountArr" :key="item.id">
                        <van-radio 
                            v-if="item.isBind"
                            :name="item.id" 
                            :class="['method-item', { 
                                'method-item-active': item.isBind && selectedWithdrawMethod === item.id 
                            }]"
                            label-position="left"
                        >
                            <div class="w-full flex items-center justify-between">
                                <img :src="item.icon" class="w-2 h-2 object-contain" alt="">
                                <span class="ml-0.5">{{ item.title }}</span>
                            </div>
                        </van-radio>

                        <!-- 未绑定 -->
                        <div v-else class="method-item unbind-item" >
                            <div class="w-full flex items-center justify-between" @click="bindMethodFn(item.id)">
                                <div class="flex items-center">
                                    <img :src="item.icon" class="w-2 h-2 object-contain" alt="">
                                    <span class="ml-0.5">{{ item.title }}</span>
                                </div>
                                <span class="text-[12px] text-[#999] flex items-center ">
                                    {{ '尚未绑定' + item.title }}
                                    <van-icon name="arrow" color="#999" class="ml-0.5" />
                                </span>
                            </div>
                        </div>
                    </template>
                </div>
                <div class="withdraw-bank bg-white rounded-[8px] p-[10px] mx-[-10px] mt-[10px]">
                    <div class="title font-bold mb-1">提现至银行卡</div>
                    <template v-for="item in bankArr" :key="item.id">
                        <van-radio 
                            v-if="item.isBind"
                            :name="item.id"
                            :class="['method-item', { 
                                'method-item-active': item.isBind && selectedWithdrawMethod === item.id 
                            }]"
                            label-position="left"
                        >
                            <div class="w-full flex items-center justify-between">
                                <img :src="item.icon" class="w-2 h-2 object-contain" alt="">
                                <span class="ml-0.5">{{ item.title }}</span>
                            </div>
                        </van-radio>
                    </template>

                    <!-- 更换其他卡 -->
                    <div class="bank_add_btn flex items-center justify-between"
                        @click="bindMethodFn(bankArr[0].id)"
                    >
                        <div class=" flex items-center">
                            <img src="@/assets/images/my/newMy/bank_add.png" class="w-2 h-2 object-contain" alt="">
                            <span class="ml-0.5 opacity-70">{{ bankArr[0].isBind ? '更换其他卡' : '添加银行卡' }}</span>
                        </div>
                        <van-icon name="arrow" color="#999" />
                    </div>
                </div>
            </van-radio-group>
        </div>
        
        <!-- 申请提现 -->
        <div 
            class="text-[#fff] text-[14px] text-center rounded-lg w-full py-[10px] mt-[20px] transition-all h-[20px] leading-[20px]"
            :class="[
                hasAnyBindAccount 
                    ? 'bg-[linear-gradient(to_right,#70B3FF_0%,#0191FF_100%)] cursor-pointer' 
                    : 'bg-[#ccc] cursor-not-allowed'
            ]"
            @click="handleWithdraw"
        >
            申请提现
        </div>
    </div>


    <!-- 会员提示弹窗 -->
    <VerifyMemberDialog v-model:show="showVerifyMemberDialog" @memberClick="handleMemberClick" />

    <!-- 提现短信验证弹窗 -->
    <VerifyCodeDialog v-model:show="showVerifyCodeDialog" @confirm="handleConfirmCodeClick" />
  </div>
</template>


<script setup>
import { onMounted, ref, nextTick } from "vue";
import alipay from "@/assets/images/my/newMy/alipay.png"
import wechat from "@/assets/images/my/newMy/wechat.png"
import bank_add from "@/assets/images/my/newMy/bank_add.png"
import VerifyMemberDialog from './components/verifyMemberDialog.vue'
import VerifyCodeDialog from './components/verifyCodeDialog.vue'
import { useRouter } from 'vue-router'


const router = useRouter()


// 提现金额数据---------------------------------
const selectPriceOption = ref(1)
const priceOptionsArr = ref([
    {
        id: 1,
        price: '1.00',
        coin: '100'
    },
    {
        id: 2,
        price: '10.00',
        coin: '1000'
    },
    {
        id: 3,
        price: '20.00',
        coin: '2000'
    },
    {
        id: 4,
        price: '30.00',
        coin: '3000'
    },
    {
        id: 5,
        price: '40.00',
        coin: '4000'
    },
    {
        id: 6,
        price: '50.00',
        coin: '5000'
    },
])



// 提现方式数据---------------------------------
const selectedWithdrawMethod = ref(1)
const accountArr = ref([  // 账户
    {
        id: 1,
        icon: wechat,
        title: '微信',
        isBind: false
    },
    {
        id: 2,
        icon: alipay,
        title: '支付宝',
        isBind: true
    }
])
const bankArr = ref([  // 银行卡
    {
        id: 3,
        icon: alipay,
        title: '招商银行',
        isBind: true
    }
])
// 计算是否有任何账户已绑定
const hasAnyBindAccount = computed(() => {
    const hasBindAccount = accountArr.value.some(item => item.isBind)
    const hasBindBank = bankArr.value.some(item => item.isBind)
    return hasBindAccount || hasBindBank
})


// 银行卡的绑定和更换
const bindMethodFn = (id) => {
    // console.log(id);
    
    switch(id) {
        case 1:  //微信
            router.push('/my/withdraw/wechat')
            break
        case 2:  //支付宝
            router.push('/my/withdraw/alipay')
            break
        case 3:  //银行卡
            const bankItem = bankArr.value.find(item => item.id === id)
            const type = bankItem?.isBind ? 'edit' : 'add'

            router.push({
                path: '/my/withdraw/bank',
                query: { type }
            })
            break
        default:
            break
    }
}


// 控制vip弹窗显示
const showVerifyMemberDialog = ref(false)
const handleMemberClick = () => {   //点击会员按钮
    showVerifyMemberDialog.value = false
}


// 控制短信验证显示
const showVerifyCodeDialog = ref(false)
const handleConfirmCodeClick = () => {   //提现短信验证
    showVerifyCodeDialog.value = false
}


//申请提现
const handleWithdraw = () => {   
    if(!hasAnyBindAccount.value) return

    showVerifyMemberDialog.value = true
}


// 初始化---------------------------------
onMounted(()=> {
    selectedWithdrawMethod.value =
        accountArr.value.find(i => i.isBind)?.id ??
        bankArr.value.find(i => i.isBind)?.id ??
        null

    showVerifyCodeDialog.value = true
})

</script>


<style scoped lang="scss">
.my-withdraw-page {
    width: 100%;
    min-height: 100vh;
    
    display: flex;
    flex-direction: column;
    background-color: #f3f3f3;
    box-sizing: border-box;
    background: url('@/assets/images/points/bg.png') no-repeat top center;
    background-size: 100% auto;
    -webkit-overflow-scrolling: touch; // iOS 平滑滚动

    .content {
        overflow-y: auto;
        overflow-x: hidden;


        .withdraw-price {
            .price-options {
                .option {
                    box-sizing: border-box;
                }
            }
        }

        .withdraw-method {
            :deep(.van-radio), .bank_add_btn, .unbind-item {
                justify-content: space-between !important;
                margin-bottom: 10px;
                border: 1px solid #f0f0f0;
                border-radius: 8px;
                padding: 10px;

                // 选中状态样式
                &.method-item-active {
                    background-color: #EAF6FF !important;
                    border-color: #0D94FF !important;
                }
            }
        }
    }
}
</style>