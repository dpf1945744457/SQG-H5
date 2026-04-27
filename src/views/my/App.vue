<template>
  <div class="my-app-page">
    <navigation-bar
      pageName="关于我们"
      :onLeftClickFn="onBackClick"></navigation-bar>
    <div class="my-app-page-content flex flex-col items-center justify-center">
      <img src="@/assets/logo.png" />
      <div class="version">{{ _appVersion }}</div>
      <div class="description">闪趣购</div>
    </div>
    <div class="privacy-page-content">
      <div class="fun-wrapper">
        <div
          class="my-cell"
          @click="onAgreement('PRIVACY')">
          <div class="cell-content solid-bottom">
            <div class="cell-title">隐私政策</div>
            <div class="cell-value">
              <van-icon name="arrow" />
            </div>
          </div>
        </div>
        <div
          class="my-cell"
          @click="onAgreement('REGISTER')">
          <div class="cell-content solid-bottom">
            <div class="cell-title">用户注册协议</div>
            <div class="cell-value">
              <van-icon name="arrow" />
            </div>
          </div>
        </div>
        <div
          class="my-cell"
          @click="onAgreement('SERVICE_SDK')">
          <div class="cell-content solid-bottom">
            <div class="cell-title">第三方共享及SDK清单</div>
            <div class="cell-value">
              <van-icon name="arrow" />
            </div>
          </div>
        </div>
        <div
          class="my-cell"
          @click="onAgreement('PRODUCT_SERVICE')">
          <div class="cell-content solid-bottom">
            <div class="cell-title">用户授权协议</div>
            <div class="cell-value">
              <van-icon name="arrow" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <AgreementPopup2
      :show="show"
      :_key="_key"
      @close="close" />
    <div class="company-box">
      <!-- <div>Copyright<span class="round-box">C</span>2025-2026</div> -->
      <div>粤ICP备2026004889号-2A</div>
      <div>深圳市闪趣购科技有限公司 版权所有</div>
    </div>
  </div>
</template>

<script setup>
import AgreementPopup2 from '@/components/AgreementPopup2';
import { useAgreement } from '@/components/AgreementPopup2/hook';
import { useUserStore } from '@/stores';
const userStore = useUserStore();

const { show, _key, onAgreement } = useAgreement();
const store = useStore();
const { proxy } = getCurrentInstance();
const router = useRouter();
const _appVersion = ref('');
const onBackClick = () => {
  router.go(-1);
};
const close = () => {
  show.value = false;
};
onMounted(() => {
  proxy.$sendMessageToApp('appVersion');
  proxy.$receiveMessageFromApp('appVersion', (data) => {
    _appVersion.value = data;
  });
});
</script>

<style lang="scss" scoped>
.my-app-page {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  position: absolute;
  &-content {
    overflow: hidden;
    text-align: center;
    img {
      margin-top: 23px;
      width: 60px;
      height: 60px;
    }
    .version {
      margin-top: 9px;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      font-weight: 400;
      color: #222220;
      line-height: 18px;
    }
    .description {
      margin-top: 10px;
      font-size: 14px;
      margin-bottom: 12px;
    }
  }
  .company-box {
    width: 100%;
    position: fixed;
    left: 0;
    bottom: 10px;
    font-size: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    color: #666666;
    .round-box {
      margin: 0px 4px;
      display: inline-block;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 1px solid #666666;
      text-align: center;
      line-height: 14px;
    }
  }
}
</style>
