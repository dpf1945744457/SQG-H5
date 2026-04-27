<template>
    <div class="coupon_page">
        <!-- 导航 开始 -->
        <navigation-bar pageName="优惠券" is-back></navigation-bar>
        <!-- 导航 end -->

        <!-- tab栏 开始 -->
        <div class="">
            <van-tabs v-model:active="menuActive" color="#FF772B" line-width="14px" @click-tab="menuEvent">
                <van-tab v-for="(item, index) in menuList" :key="`menu_${index}`" :title="item.name"></van-tab>
            </van-tabs>
        </div>
        <!-- tab栏 end -->

        <!-- 内容 开始 -->
        <div class="">
            <no-data />
        </div>
        <!-- 内容 end -->


    </div>
</template>
  
<script setup>
const menuList = ref([
    { name: "未使用", id: 0 },
    { name: "已使用", id: 1 },
    { name: "已失效", id: 2 },
]);
const menuActive = ref(0);

onMounted(() => {

})
</script>
  
<style lang="scss" scoped>
.coupon_page {
    width: 100%;
}
</style>