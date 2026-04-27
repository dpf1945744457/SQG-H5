<template>
    <div class="eommerce-channel-page">
        <img src="@/assets/images/download/ecommerce.png" alt="" class="bg-img">

        <div class="content-box">
      <img
        src="@/assets/logo.png"
        alt=""
        class="app-icon"
      />
      <span class="app-title">闪趣购商城</span>
      <img src="@/assets/images/download/app-des.png" alt="" class="app-desc" />
      <div
        class="download-btn flex items-center justify-center gap-[8px]"
        @click="onDownloadHandle"
      >
        <span>下载闪趣购商城APP</span>
      </div>
      <!-- @click="onOpenApp" -->
      <span class="has-app" @click="onOpenApp">已安装APP,立即打开 >></span>
      <div
        class="bottom flex items-center justify-between text-[10px] text-[#fff]"
      >
        <span>应用名称：闪趣购商城APP</span>
        <span>开发者:深圳市煜钥科技有限公司</span>
      </div>
    </div>
    
  </div>

  <WxMask ref="wxMaskRef" />
</template>


<script setup>
import { onMounted } from "vue";
import { useRoute } from "vue-router";
import WxMask from "./components/WxMask";
import onDownload from "@/utils/downloadApp";
import { copyTextFn } from "@/utils/utils";
import { Toast } from "vant";

const { proxy } = getCurrentInstance();
const route = useRoute();
const isMiniProgram = proxy.$global.isMiniProgram;
const isiOS = proxy.$global.isiOS;

// 下载---------------------------------------------------
const wxMaskRef = ref(null);
const onDownloadHandle = () => {
  if (isMiniProgram) {
    wxMaskRef.value.showMask();
    return;
  }

  const isOfficial = route.meta.isOfficial;
  onDownload("", isOfficial);
};

// 打开APP---------------------------------------------------
const onOpenApp = () => {
  if (isMiniProgram) {
    wxMaskRef.value.showMask();
    return;
  }

  // 使用配置的 URL Scheme
  const urlScheme = proxy.$global.appUrlSchemes;
  const startTime = Date.now();
  let isAppOpened = false;
  if (isiOS) {
    window.location.href = urlScheme;
  } else {
    const iframe = document.createElement("iframe");
    iframe.style.display = "none";
    iframe.src = urlScheme;
    document.body.appendChild(iframe);

    // 3秒后清理 iframe
    setTimeout(() => {
      if (iframe.parentNode) {
        document.body.removeChild(iframe);
      }
    }, 3000);
  }

  // 监听页面可见性变化（APP 打开后页面会隐藏）
  const handleVisibilityChange = () => {
    if (document.hidden) {
      isAppOpened = true;
    }
  };
  const handlePageHide = () => {
    isAppOpened = true;
  };

  document.addEventListener("visibilitychange", handleVisibilityChange);
  window.addEventListener("pagehide", handlePageHide);
  setTimeout(() => {
    // 2秒后检测是否成功打开
    const endTime = Date.now();
    // 如果页面没有失去焦点且时间差小于2.5秒，说明APP没有打开
    if (!isAppOpened && endTime - startTime < 2500) {
      Toast("未检测到已安装的APP，请先下载安装");
    }

    // 清理事件监听
    document.removeEventListener("visibilitychange", handleVisibilityChange);
    window.removeEventListener("pagehide", handlePageHide);
  }, 2000);
};

onMounted(() => {
  if (isMiniProgram) {
    wxMaskRef.value.showMask();
    return;
  }
});
</script>


<style lang="scss" scoped>
.eommerce-channel-page {
    width: 100%;
    height: 100%;
    background: #fff;
    position: relative;
    overflow-y: auto;

    .bg-img {
        width: 100%;
        object-fit: contain;
    }

  .content-box {
    position: relative;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    z-index: 999;
    margin-top: -320px;


    .app-icon {
      width: 72px;
      height: 72px;
      object-fit: contain;
    }
    .app-title {
      color: #fff;
      font-size: 18px;
      margin: 5px 0;
    }
    .app-desc {
      width: 159px;
      height: 26px;
      object-fit: contain;
    }
    .download-btn {
      width: 80%;
      height: 50px;
      border-radius: 40px;
      font-size: 18px;
      color: #FF5612;
      margin: 10px 0;
      background: linear-gradient(
        to bottom,
        #ffffff 0%,
        #FFC3AB 100%
      );
    }
    .has-app {
      color: #fff;
      font-size: 12px;
    }
    .bottom {
      width: 100%;
      padding: 0 20px;
      padding-bottom: max(80px, env(safe-area-inset-bottom));
      margin-top: 40px;
      box-sizing: border-box;
    }
  }
}
</style>