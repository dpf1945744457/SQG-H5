<template>
    <div class="my-cart-page min-h-screen bg-gray-50 flex flex-col">
        <navigation-bar pageName="购物车" :isBack="true" />


        <!-- 内容区域 -->
        <div class="content">
            <!-- 未登录 -->
            <template v-if="!userStore.info">
                <div class="no-login">

                </div>
            </template>


            <!-- 已登录 -->
            <template v-else>
                <div class="cart-content">

                </div>
            </template>
            <!-- 加载中状态 -->
            <!-- <div v-if="loading" class="flex justify-center pt-52">
                <van-loading size="24px" color="#ff5e3a">加载中...</van-loading>
            </div> -->

            <!-- 空购物车状态 -->
            <!-- <div v-else-if="!cartItems.length" class="flex flex-col items-center justify-center pt-48">
                <van-icon name="shopping-cart" color="#f97316" />
                <span class="text-gray-500 text-sm mb-10">购物车还是空的</span>
                <button
                    class="w-60 h-20 bg-gradient-to-r from-orange-500 to-orange-400 text-white text-sm rounded-full shadow-lg active:scale-98 transition-transform"
                    @click="goShopping"
                >
                    去逛逛
                </button>
            </div> -->
        </div>

    </div>
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import { onMounted, reactive } from 'vue'
import { useUserStore } from "@/stores";
import { useRoute, useRouter } from 'vue-router';
import { getCartListApi } from '@/api/mycart';


const userStore = useUserStore()
const route = useRoute()
const router = useRouter()


// 获取购物车列表
const requestData = reactive({
    pageNum: 1,
    pageSize: 10,
})
const getCartListFn = async () => {
    const res = await getCartListApi({
        pageNum: requestData.pageNum.toString(),
        pageSize: requestData.pageSize.toString(),
    })
    console.log(111, res);
}



onMounted(()=>{
    if(userStore.info){
        getCartListFn()
    }
})
</script>



<style scoped lang="scss">
.my-cart-page {
    .content {

    }
}
</style>