<template>
    <div class="relative bg-[#F8F8F8]">
        <navigation-bar pageName="确认订单" :is-back="true"></navigation-bar>
        <div class="p-[14px] w-full">
            <div class=" w-full h-[68px] bg-[#fff] flex flex-row justify-between items-center rounded-[8px] px-[12px] mb-[10px]" @click="goAddr">
                <div class="flex flex-row justify-between items-center" v-if="!addressInfo.contactName">
                    <img src="@/assets/images/turntable/address.png" class="w-[20px] h-[20px] mr-[6px]" alt="">
                    <p class="text-[#333333] text-[14px] leading-[22px]">请添加收货地址信息</p>
                </div>
                <div v-else class="flex flex-col items-start text-[12px]">
                    <div class="flex leading-[22px]">
                        <div class="text-[#333333] text-[14px] font-['Roboto-Medium'] font-[600] mr-[10px]">{{ addressInfo.contactName  }}</div>
                        <div class="text-[rgba(51,51,51,0.60)] text-[12px]">{{ addressInfo.contactTel }}</div>
                    </div>
                    <div class="flex text-[rgba(51,51,51,0.60)] text-[12px] leading-[22px]">
                        <span class="mr-[4px]">{{ addressInfo.province }}</span>
                        <span class="mr-[4px]">{{ addressInfo.city }}</span>
                        <span class="mr-[4px]">{{ addressInfo.district }}</span>
                        <span>{{ addressInfo.address }}</span>
                    </div>
                </div>
                <div class="text-[rgba(51,51,51,0.40)] text-[16px]">
                    <van-icon
                        size="0.4rem"
                        name="arrow"
                        />
                </div>
            </div>
            <div class="mb-[10px] bg-[#fff] p-[12px]">
                <div class="text-[#333333] text-[14px] mb-[10px]">闪趣购商城</div>
                <div class="flex flex-row items-center">
                    <img :src="goodsInfo.picture" class="w-[88px] h-[88px] mr-[8px]" alt="">
                    <div class="flex flex-col w-full">
                        <p class="text-[#333333] text-[12px] leading-[22px] font-['DINAlternate'] mb-[11px]">{{ goodsInfo.spuName }}</p>
                        <div
                            class="flex flex-row justify-start items-start text-[rgba(51,51,51,0.60)] text-[12px] leading-[22px] mb-[13px]">
                            <p class="mr-[13px]">{{ goodsInfo.skuName }}</p>
                        </div>
                        <div class="flex flex-row justify-between w-full">
                            <div class="text-[#333333] text-[16px] font-bold">￥{{ goodsInfo.price }}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="p-[12px] text-[#333333] text-[12px] leading-[22px] bg-[#fff] rounded-[8px]">
                <div class="flex flex-row justify-between">
                    <div>商品金额</div>
                    <div>￥{{ goodsInfo.price }}</div>
                </div>
                <div class="flex flex-row justify-between">
                    <div>运费</div>
                    <div>￥{{ goodsInfo.shippingPrice }}</div>
                </div>
            </div>
            
        </div>
        <div class="fixed bottom-0 left-0 right-0 flex flex-row justify-between items-center bg-[#ffffff] px-[12px] py-[14px]">
            <div></div>
                <div
                @click="confirm"
                    class="text-[#ffffff] text-[16px] leading-[46px] bg rounded-[100px] w-[118px] h-[46px] text-center">
                    确认领取</div>
            </div>
    </div>
</template>

<script setup>
import NavigationBar from '@/components/NavigationBar'
import { orderPre,orderConfirm, getDefaultAddress } from '@/api/lottery'
import { onMounted, ref } from 'vue';
import { Toast } from "vant";
import { useRoute, useRouter } from 'vue-router'
const { proxy } = getCurrentInstance()
const route = useRoute();
const router = useRouter();
const goodsInfo = ref({});
const addressInfo = ref({});
const emit = defineEmits(['toRouter', 'toRouterApp'])
const goAddr = () => {
    proxy.$sendMessageToApp('getAddress')
}
proxy.$receiveMessageFromApp('getAddress', async function (data) {
  if (data) {
    addressInfo.value = data
  }
})

const getData = async() => {
    const res = await orderPre(route.query.id);
    if(res.data){
        const drawInfo = route.query.drawInfo ?? '';
        goodsInfo.value = res.data;
        // 从我的奖品进入 反之从弹框进入
        if(drawInfo){
            const info = JSON.parse(drawInfo);
            goodsInfo.value = {...info, ...goodsInfo.value}
        } else {
            goodsInfo.value = {...route.query, ...goodsInfo.value}
        }
    }
}

const confirm = async () => {
    if(!addressInfo.value.id){
        Toast('请添加收货地址');
        return;
    }
    const res = await orderConfirm({recordId: route.query.id, addressId: addressInfo.value.id});
    if(res.data){
        Toast('领取成功');
        setTimeout(() => {
            router.go(-1)
        }, 500)
    }
}

const getAddress = async () => {
    const res = await getDefaultAddress();
    if(res.data){
        addressInfo.value = res.data;
    }
}

onMounted(() => {
    const info = route.query;
    if(info){
        getData();
        getAddress();
    }
})
</script>

<style scoped>
div {
    box-sizing: border-box;
}
.modelBg{
    background: linear-gradient(to left, 
  rgba(189, 226, 255, 0.55), 
  rgba(255, 255, 255, 0))
}
.bg {
    background: linear-gradient(to right, #70B3FF, #0191FF);
}
</style>