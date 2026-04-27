<template>
  <div class="privacy-page">
    <navigation-bar
      pageName="隐私中心"
      :onLeftClickFn="onBackClick"
    ></navigation-bar>
    <div class="privacy-page-content">
      <div class="fun-wrapper">
        <div class="my-cell" @click="onAgreement('PRIVACY')">
          <div class="cell-content solid-bottom">
            <div class="cell-title">隐私政策</div>
            <div class="cell-value">
              <van-icon name="arrow" />
            </div>
          </div>
        </div>
        <div class="my-cell" @click="onAgreement('REGISTER')">
          <div class="cell-content solid-bottom">
            <div class="cell-title">用户注册协议</div>
            <div class="cell-value">
              <van-icon name="arrow" />
            </div>
          </div>
        </div>
        <div class="my-cell" @click="onAgreement('SERVICE_SDK')">
          <div class="cell-content solid-bottom">
            <div class="cell-title">第三方共享及SDK清单</div>
            <div class="cell-value">
              <van-icon name="arrow" />
            </div>
          </div>
        </div>
        <div class="my-cell" @click="onAgreement('PRODUCT_SERVICE')">
          <div class="cell-content solid-bottom">
            <div class="cell-title">用户授权协议</div>
            <div class="cell-value">
              <van-icon name="arrow" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <agreement-popup ref="agreementPopupRef" :_key="agreementKey" />
</template>

<script setup>
import NavigationBar from "@/components/NavigationBar";
const { proxy } = getCurrentInstance();
import { useUserStore } from '@/stores'
const userStore = useUserStore();

const router = useRouter();
const store = useStore();
const onBackClick = () => {
  router.go(-1);
};

import agreementPopup from "@/components/agreementPopup/index.vue";
const agreementPopupRef = ref(null);
const agreementKey = ref("");
const onAgreement = (keys) => {
  agreementKey.value = keys;
  agreementPopupRef.value.show = true;
};
</script>

<style lang="scss" scoped>
.privacy-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  &-content {
    flex-grow: 1;
    overflow: hidden;
  }
}
</style>
