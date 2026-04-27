<template>
  <teleport to="body">
    <div class="dialog">
      <van-dialog :show="show" :showConfirmButton="false">
        <van-icon v-if="showClose" class="dialog-close" name="cross" @click="show = false" />
        <div class="dialog-content">
          <img class="img" src="@/assets/images/dialog/checkUpdate/rocket.png" alt="" />
          <div class="title">发现新版本</div>
          <div class="content">
            <div v-html="content"></div>
            <div class="btnWrap">
              <van-button class="btn theme-bg" @click="closed" :disabled="start">
                立即更新
              </van-button>
            </div>
            <div class="progressWrap" v-if="start">
              <div>下载进度</div>
              <div class="progress">
                <van-progress color="#1c2a39" :percentage="progress" />
              </div>
            </div>
          </div>
        </div>
      </van-dialog>
    </div>
  </teleport>
</template>

<script setup> 
import { getAppVersion, getAppStore } from '@/utils/auth'
import { reqAppVersion } from '@/api/base'
import onDownload from '@/utils/downloadApp'
import { getCurrentInstance } from 'vue'
const show = ref(false)
const showClose = ref(false)
const content = ref('软件版本有更新，请下载最新版本。')
const progress = ref(0)
const start = ref(false)
const { proxy } = getCurrentInstance()
const closed = () => {
  // ios跳转到应用商店
  if (proxy.$global.isiOS) return (window.location.href = proxy.$global.IOS_DOWN_LINK)

  onDownload(progress_cb, getAppVersion() !== 'VERIFY')
  if (proxy.$global.isAndroid) start.value = true
}
const progress_cb = _progress => {
  progress.value = _progress
}
const route = useRoute()
const time = ref(null)
onMounted(() => {
  time.value = Date.now()
  const checkVersion = () => {
    let ua = navigator.userAgent
    if (
      !route.path.includes('agreement') &&
      !window.frameElement &&
      ((ua.includes('uni-app') && ua.includes('Html5Plus') && ua.includes('qsh')) ||
        (ua.includes('15E148') &&
          !ua.includes('Safari') &&
          !ua.includes('Micro') &&
          !ua.includes('qq') &&
          ua.includes('qsh')))
    ) {
      reqAppVersion({ 
        ostype: proxy.$global.isAndroid ? 'ANDROID' : 'IOS',
        appStore: getAppStore()
      }).then(res => {
        const version = res.data?.versionName?.replace(/v/g, '')?.replace(/\./g, '')
        // console.log(555, getAppStore());
        // console.log(666, res);
        
        if ((version * 1 > proxy.$global.appVersionNum )&&( getAppVersion() == 'OFFICIAL')) { 
          show.value = true
          showClose.value = res.data.necessary == 'N'
          content.value = res.data.content
          proxy.$global.ANDRIOD_DOWN_LINK =  proxy.$global.ANDRIOD_VRIFY_DOWN_LINK =  proxy.$global.ANDRIOD_DOWN_URL + res.data.appUrl
        }
      })
    }
  }

  const checkAppVersionNum = () => {
    if (Date.now() - time.value < 5000) {
      if (proxy.$global.appVersionNum == 0) {
        setTimeout(checkAppVersionNum, 500)
      } else {
        checkVersion()
      }
    } else {
      return
    }
  }

  checkAppVersionNum()
})

// defineExpose({ show, showClose });
</script>

<style lang="scss" scoped>
.dialog {
  ::v-deep(.van-popup) {
    background-color: unset;
    border-radius: unset;
    overflow: hidden;
    width: auto;
  }
  &-close {
    font-size: 20px;
    position: absolute;
    right: 0;
    top: 25px;
    color: rgba(255, 255, 255, 0.8);
  }
  &-content {
    margin-top: 150px;
    padding: 10px 0 30px;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 1) 0%,
      rgba(255, 255, 255, 1) 20%,
      rgba(255, 255, 255, 1) 100%
    );
    border-radius: 0px 0px 17px 17px;
    width: 255px;
    position: relative;
    > .img {
      width: 255px;
      height: 116px;
      position: absolute;
      top: -110px;
      z-index: -1;
    }
    .title {
      text-align: center;
      // padding-bottom: 20px;
      font-size: 16px;
      font-family: Microsoft YaHei, Microsoft YaHei;
      font-weight: bold;
      color: #212121;
      // border-bottom: 1px solid #cccccc;
      margin: 0 10px;
    }
    .content {
      padding: 15px 15px 0;
      font-size: 14px;
      line-height: 20px;
      > .progressWrap {
        display: flex;
        align-items: center;
        margin-top: 20px;
        > .progress {
          flex: 1;
          margin-left: 10px;
        }
      }
    }
  }
}
.btnWrap {
  margin: 0 15px;
  margin-top: 20px;
  > .btn {
    width: 160px;
    height: 40px;
    line-height: 40px;
    margin: 0 auto;

    display: block;
    border-radius: 40px;
    border: none;
    font-weight: 400;
    font-size: 16px;
    text-align: center;
    font-style: normal;
    text-transform: none;
  }
}
</style>
