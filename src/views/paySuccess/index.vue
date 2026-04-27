<template>
  <div class="page">
    <div class="content">
      <!-- <div class="congrats">恭喜您已经成功开通会员</div> -->
      <div class="redirecting" v-if="countDown > 0">会员开通中，请稍等...</div>
      <div class="redirecting" v-if="countDown == 0">
        开通成功, 会员将在3~5分钟内发放
        <br />
        <br />
        请耐心等待...
      </div>
      <div class="spinner">
        <div v-if="countDown > 0" class="circle"></div>
      </div>
      <!-- <div class="countDown">{{ countDown }}</div> -->
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { appTabBarController } from '@/utils/appJS'
import { Dialog, Toast } from 'vant'
import { sunStrike, sunPush } from '@/api/prescribed'
import { version } from '@/api/home'
const router = useRouter()
const route = useRoute()
const { proxy } = getCurrentInstance()
const countDown = ref(1)
import { useUserStore } from '@/stores'
const userStore = useUserStore()

const redirectAfterVipOpen = () => {
  const redirectPath = localStorage.getItem('vipRedirectPath')
  const noReload = localStorage.getItem('noReload')
  if (redirectPath) {
    localStorage.removeItem('vipRedirectPath')
    proxy.appTabBarController(redirectPath, true)
  } else if(noReload){
    localStorage.removeItem('noReload')
    proxy.$sendMessageToApp('reloadUser')
    proxy.appTabBarController(noReload, false)
  }else{
    proxy.appTabBarController('/limit', true)
  }
}

const applyStatus = ref('WAIT')
const getLimitStatus = async () => {
  // version接口只判断是否来源于渠道，false审核版,true正式版
  const res = await version()
  const appVersion = res.data
  if (appVersion) {
    const isQuota = route.query.isQuota === 'true'
    // console.log(222, isQuota);
    
    // loanInfo().then(async res => {
    //   applyStatus.value = res.data.applyStatus
    localStorage.setItem('lastIsShowQuota', 'true');
    proxy.$sendMessageToApp('reloadUser')
    setTimeout(()=>{
      redirectAfterVipOpen()
    }, 500)
    return


    if (!isQuota) {
      // 会员页开会员
      router.replace({ path: '/limit' })
    } else {
      // 额度页开会员
      // const res = await vipSucc()
      // if (res.rspCode === '0000') {
      // proxy.$sendMessageToApp('reloadUser')


      let timer2 = setTimeout(() => {
      // 先刷新用户信息，确保会员状态更新
      proxy.$sendMessageToApp('reloadUser')
      // localStorage.setItem('lastIsShowQuota', null);
      // 延迟跳转，确保用户信息已刷新，并设置重新加载页面
      setTimeout(() => {
        redirectAfterVipOpen()
      }, 500)
      clearInterval(timer2)
      timer2 = null
      }, 2000)
  
      //买完会员不用走微阳光
   /*    const res = await sunStrike({
        customerId: userStore.info.id,
        channelId: ''
      })
      if (res.rspCode === '0000') {
        const strikeData = res.data // 1通过 2不通过
        switch (strikeData) {
          case 1:
            handleSunPush()
            break
          case 2:
            Dialog.alert({
              message: '领取失败，请重新领取'
            })
            break
          default:
            break
        }
      } */


      // Toast({
      //   title: "提示",
      //   message: "开通成功",
      //   onClose() {
      //     let timer2 = setTimeout(()=>{
      //       appTabBarController("/my");
      //       clearInterval(timer2);
      //       timer2 = null;
      //     },3000)
      //   },
      // });
     
      // }

       // clearInterval(timer)
      // timer = null
    }
    // })
  } else {
    // 先刷新用户信息，确保会员状态更新
    proxy.$sendMessageToApp('reloadUser')
    // 延迟跳转，确保用户信息已刷新，并设置重新加载页面
    setTimeout(() => {
      proxy.appTabBarController('/member', true)
      // proxy.appTabBarController('/', true)
    }, 500)
  }
}

let timer = setInterval(() => {
  countDown.value--
  // if (countDown.value === 0) {
  // }
}, 1000)

// 进件
const handleSunPush = async () => {
  try {
    const res = await sunPush({
      customerId: userStore.info.id,
      channelId: ''
    })
    if (res.rspCode === '0000') {
      switch (res.data.result) {
        case 'success':
          let timer2 = setTimeout(() => {
            proxy.$sendMessageToApp('reloadUser')
            router.replace({ path: '/prescribedAmount/loading' })
            // proxy.$sendMessageToApp('tabBarController', { index: route.query.url || '/my' })
            clearInterval(timer2)
            timer2 = null
          }, 2000)
          break
        case 'failed':
          Dialog.confirm({
            message: res.data.message,
            confirmButtonText: '去修改'
          })
            .then(() => {
              router.push({ path: '/cust-info' })
            })
            .catch(() => {})
          break

        default:
          break
      }
    }
  } catch (error) {
    console.error(error)
  }
}
onMounted(() => {
  getLimitStatus()
})
</script>

<style scoped lang="scss">
.page {
  height: 100%;
  width: 100%;
  background: #ffffff;
  position: relative;
  .content {
    position: absolute;
    width: 100%;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 16px;
    text-align: center;
    .congrats {
      margin-bottom: 20px;
      font-weight: bold;
      color: #ff772b;
    }

    .redirecting {
      margin-bottom: 10px;
      color: #ff772b;
    }

    .spinner {
      display: inline-block;
      position: relative;
      width: 64px;
      height: 64px;
    }

    .circle {
      box-sizing: border-box;
      display: block;
      position: absolute;
      width: 51px;
      height: 51px;
      margin: 6px;
      border: 6px solid #ff772b;
      border-radius: 50%;
      animation: spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite; /* Adding animation */
      border-color: #ff772b transparent transparent transparent;
    }

    @keyframes spin {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }

    .countDown {
      font-size: 20px;
      font-weight: bold;
      color: #ff772b;
      margin-top: 20px;
    }
  }
}
</style>
