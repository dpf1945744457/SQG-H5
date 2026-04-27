<template>
  <div class="block">
    <navigation-bar :isLine="false" isBack pageName="囤年货"> </navigation-bar>
    <div class="block-content" id="product-zone-gift-content">
      <img
        src="@/assets/images/block/newCard/Frame302@2x.png"
        alt=""
        class="year-area-img"
      />

      <div>
        <div class="tabList-box">
          <van-tabs
            v-model:active="active"
            sticky
            offset-top="2.3rem"
            color="#EB1A39"
            background="#FFFFFF"
            line-width="1rem"
            title-active-color="#EB1A39"
            title-inactive-color="#999"
          >
              <van-tab title="新春年货礼">
                <home-product
                  style="margin-top: 10px"
                  :regionType="proxy.$global.YEAR_GIFT"
                ></home-product>
              </van-tab>
              <van-tab title="焕新潮电礼">
                <home-product
                  style="margin-top: 10px"
                  :regionType="proxy.$global.NEW_ELE_GIFT"
                ></home-product>
              </van-tab>
          </van-tabs>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import HomeProduct from "@/components/HomeProduct/index";
const active = ref(0);
const { proxy } = getCurrentInstance();
</script>

<style lang="scss" scoped>

.block {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #FE4123;
  &-content {
    flex: 1;
    overflow-y: auto;
    .listWrap {
      padding: 15px;
    }
    .year-area-img{
        width: 100%;
    }
    
    .tabList-box {
      margin-top: 10px;
      margin: 6px 10px;
      $custom_height: 90px;
      min-height: calc(100vh - #{$custom_height});
      :deep(.van-tabs) {
      .van-tabs__nav--line {
        background: #fff;
        padding-bottom: 9px;
      }
    }
    }
  }
}
:deep(.van-list__finished-text){
    color: #fff;
}
</style>
