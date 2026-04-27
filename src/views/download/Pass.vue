<template>
  <div class="pass-page">
      <div class="pass-content flex flex-col items-center justify-between">
        <div class="flex flex-col items-center justify-center gap-[10px]">
            <span class="text-[#333333] text-[16px] font-bold">恭喜！您的提交已通过初审</span>
            <span class="text-[#333333] text-[12px] opacity-60">智能评估额度 额度可消费可提现</span>
            <!-- <span class="text-[#333333] text-[50px] font-bold"><span class="text-[30px]">¥</span>30,000</span> -->
        </div>
        <div class="w-full flex flex-col items-center">
            <div class="w-full flex items-center justify-between">
                <span class="text-[#333333] text-[12px] opacity-60">获得方式</span>
                <span class="text-[#333333] text-[12px]">在APP中领取使用</span>
            </div>
            <div class="download-btn flex items-center justify-center gap-[8px]" @click="onDownloadHandle">
                <img :src="downloadIcon" alt="" class="w-[20px] h-[20px] object-contain">
                <span>立即下载领取额度</span>
            </div>
            <div class="text-[12px] text-[#333333] flex items-center justify-center gap-[5px]"> 
                <span class="leading-[12px]">即将失效</span>
                <van-count-down class="text-[#0059ff] font-bold text-[12px] leading-[12px]" :time="countdown" />
            </div>
        </div>
      </div>
      
  </div>

  <WxMask ref="wxMaskRef" />
</template>


<script setup>
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import WxMask from './components/WxMask'
import downloadIcon from '@/assets/images/download/download-img.png'
import onDownload from '@/utils/downloadApp'
import { channelLogs } from '@/api/base'
import { useUserStore } from '@/stores'



const { proxy } = getCurrentInstance()
const userStore = useUserStore()
const route = useRoute()
const router = useRouter()
const isMiniProgram = proxy.$global.isMiniProgram
const isiOS = proxy.$global.isiOS


const channelLogsFn = async () => {   //埋点
    if (route.query.channel) {
        const channel = route.query.channel
        const data = {
            objectType: 'PARTNER',
            objectId: channel
        }
        channelLogs(data)
        // onDownloadHandle()  // 暂时关闭下载功
    }
}


// 下载----------------------------
const wxMaskRef = ref(null)
const onDownloadHandle = () => {
    // router.replace(`/download/SMSChannel?channel=${channel}&logs=false`)
    // return
    const channel = route.query.channel
    if(userStore.preOpenCardPartner.includes(channel)) {
        router.replace(`/download/SMSChannel?channel=${channel}&logs=false`)
        return
    }else {
        if (isMiniProgram) {
            wxMaskRef.value.showMask()
            return
        }
        const isOfficial = route.meta.isOfficial
        onDownload('', isOfficial)
    }
}


// 倒计时-------------------------------
const countdown = ref(60 * 60 * 60 * 1000) // 1小时，单位：秒
onMounted(()=> {
    if (isMiniProgram) {
        wxMaskRef.value.showMask()
        return
    }
    channelLogsFn()
})
onUnmounted(() => {
})
</script>


<style scoped lang="scss">
.pass-page {
    width: 100%;
    height: 100%;
    background: url('@/assets/images/download/pass-bg.png') no-repeat;
    background-size: 100%;
    padding-top: 25%;
    box-sizing: border-box;

    .pass-content {
        width: 94%;
        height: 325px;
        margin: 0 auto;
        background: url('@/assets/images/download/pass-content-bg.png') no-repeat;
        background-size: 100%;
        padding: 20px;
        box-sizing: border-box;

        .download-btn{
            width: 100%;
            height: 50px;
            margin: 0 auto;
            background: #0059FF;
            border-radius: 40px;
            color: #fff;
            font-size: 16px;
            margin-top: 20px;
            margin-bottom: 15px;
        }
    }
}
</style>