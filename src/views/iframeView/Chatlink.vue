<template>
  <div class="iframe-page">
    <NavigationBar pageName="在线咨询" :onLeftClickFn="onBackClick" ></NavigationBar>


    <div class="iframe-page-context">
      <iframe
        ref="iframeRef"
        class="external-links"
        id="iframe"
        :src="url"
        scrolling="auto"
        frameborder="0"
      ></iframe> 
    </div>
  </div>
</template>

<script setup>
import NavigationBar from "@/components/NavigationBar";
import { onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { sendMessageToApp } from '@/utils/appBridge'


const { proxy } = getCurrentInstance()
const router = useRouter();
const route = useRoute();


// 返回处理函数--------------------------------------------
const onBackClick = () => {
  if (fromPage.value === 'uniapp') {  // 壳子的跳转
    sendMessageToApp('goBack')
    router.go(-1)
    
    return
  }

  // h5的跳转-------------------------------------------
  nextTick(() => {
    router.go(-2)
  })
};


// 初始化----------------------------------------------
const iframeRef = ref(null);
const fromPage = ref('');
const url = ref("");
onMounted(() => {
  // 保存来源页面信息
  fromPage.value = route.query.from || '';
  
  // 客服页面------------------------------------------
  const groupid = route.query.groupid || ''
  url.value = 
    `/chatlink.html?fallback=1${groupid ? `&groupid=${groupid}` : ''}&requestperms=true`;
});
</script>

<style lang="scss" scoped>
.iframe-page {
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  &-context {
    height: 100%;
  }
}
</style>
