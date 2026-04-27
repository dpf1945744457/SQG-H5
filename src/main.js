import { setAppVersion, setAppStore, getUserInfo, getToken } from '@/utils/auth'
import { createApp } from 'vue'
import App from '@/App.vue'
import store from '@/store'
import router from '@/router'
import '@/styles/index.scss'
import '@/styles/reset.scss'
import '@/styles/goods.scss'
import 'vant/lib/index.css' // 全局引入样式
import '@/styles/space.scss' // 全局引入间距样式
import '@/styles/tailwind.scss'
import 'amfe-flexible'
import vant from 'vant'
import '@/permission'
import { onToast, onToastSucc, onToastFail } from '@/utils/toast'

import {
  productRouter,
  adRouter,
  goodsRouter,
  menuRouter,
  funcRouter,
  toCart,
  toServe,
  toAddress,
  toSelectAddress,
  toSubmitOrder,
  toVideo,
  toAddressAdd
} from '@/utils/toRouter'
import { updateAdClick, getConfing } from '@/api/base'
import { formatMoney, parseTime, validPhone, formatValue } from '@/utils/common'
import {
  appLogin,
  appGoodsDetail,
  appOtherWebView,
  appTabBarController,
  appOrderDetail,
  appGoBack,
  appGoPage
} from '@/utils/appJS'
import '@/utils/callalipayjs_v4.js'
import logo from '@/assets/logo.png'
import global from '@/constant/Global'
import '@/assets/font/index.css' // 字体导入
import '@/utils/IsIphoneX'


// 是否开启vconsole------------------------------------------
import VConsole from 'vconsole'
let vConsole = null
const initVConsole = () => {
  if (!vConsole) {
    vConsole = new VConsole({
      defaultPlugins: ['network', 'element', 'storage']
    })
  }
}
if (import.meta.env.VITE_APP_ENV !== 'production') {
  initVConsole()
}
window.initVConsole = initVConsole


// svg图标
import SvgIcon from '@/components/SvgIcon'
// 注册指令
import plugins from '@/plugins' // plugins

import { Lazyload } from 'vant'
const app = createApp(App)

// 公共组件
import NavigationBar from '@/components/NavigationBar'
import NoData from '@/components/NoData'
// 注册公共组件
app.component('svg-icon', SvgIcon)
app.component('navigation-bar', NavigationBar)
app.component('no-data', NoData)

// 引入pinia
import { pinia, useUserStore, useHomeStore, useCategoryStore } from '@/stores'
app.use(pinia)

// app 通讯方法
import { sendMessageToApp, receiveMessageFromApp } from '@/utils/appBridge'

// 处理审核版正式版,获取用户信息,获取应用商店下载渠道
const oneKeyLoginResponse = data => {
  // 检查 data 是对象还是字符串
  if (typeof data === 'object' && data !== null) {
    const { token, userInfo } = data

    if (token) {
      // 设置 token
      useUserStore().SET_TOKEN(token)
      // 如果有用户信息，直接设置
      if (userInfo) {
        useUserStore().SET_USER(userInfo)
      } else {  // 没有用户信息才去请求
        useUserStore().GetInfo()
      }
    } else {
      useUserStore().FedLogOut()
    }
  } else {
    // 如果是字符串或其他类型，按原来的逻辑处理为 token
    const token = data
    if (token) {
      useUserStore().SET_TOKEN(token)
      useUserStore().GetInfo()
    } else {
      useUserStore().FedLogOut()
    }
  }

  // 标记已收到响应
  hasReceive.push('getKeyLoginResponse')
}
const getAppChannel = data => {
  setAppVersion(data)
  hasReceive.push('getAppChannel')
}
const getAppStore = data => {
  setAppStore(data)
  hasReceive.push('getAppStore')
}
const appVersion = data => {
  global.appVersion = data
  global.appVersionNum = Number(data.replace('v', '').split('.').join(''))
  hasReceive.push('appVersion')
}
const getH5Url = () => {
  sendMessageToApp('jumpPage', {
    jumpUrl: router.currentRoute.value.path,
    query: router.currentRoute.value.query
  })
}
const reloadUrl = reloadFlag => {
  useUserStore().SET_RELOADFLAG(reloadFlag)
}
const tabbarShow = (_url, categoryId = '') => {
  // 分类id
  const categoryStore = useCategoryStore()
  if (categoryId) {
    categoryStore.setCategoryId(categoryId)
  }
  // 跳转路径
  const url = _url.replace(/^https?:\/\/[^\/]+/, '')
  if (router.currentRoute.value.path !== url) {
    router.replace(url)
  }
  window.onLeftClickFn = () => false
}
const refreshWebView = _url => {
  // 需要该方法防止报错而已 全局不需要任何操作
  return false
}
const h5GoBack = () => {
  // 如果是app_index页面 只需要全部由H5控制返回即可
  // 如果是app_web页面 优先由h5的onLeftClickFn控制 如果没有则判断H5长度选择H5返回还是app返回
  // if (window.onLeftClickFn) {
  //   window.onLeftClickFn();
  // } else {
  //   if (router.currentRoute.value.path === "/pay-result") {
  //     return;
  //   }
  //   if (window.history.length > 1) {
  //     router.go(-1);
  //   } else {
  //     sendMessageToApp("goBack");
  //   }
  // }
  if (router?.options?.history?.state?.back) {
    router.go(-1)
  } else {
    sendMessageToApp('goBack')
  }
}
const getBundleId = bundleId => {
  global.bundleId = bundleId
}
const refreshOrder = () => {
  sendMessageToApp('runJS', {
    effect: '/my',
    func: 'runJS_reloadPage()'
  })
}
const sxgAdpopupShown = index => {
  const homeStore = useHomeStore()
  homeStore.setAdPopupCloseIndex(index)
  if (index !== 0) {
    // console.log(555, index);
    // localStorage.setItem('sxg-adpopup-shown', 'true')
  }
}
const receiveGlobalData = globalData => {
  if (globalData.screenOffTime && globalData.appResumeTime) {
    if (globalData.appResumeTime - globalData.screenOffTime > 10 * 60 * 1000) {
      console.log('应用10分钟未操作。。。');
      sendMessageToApp('forceRefreshPage')
    }
  }
}


// 全局方法挂载
app.config.globalProperties.logo = logo
app.config.globalProperties.onToast = onToast
app.config.globalProperties.onToastSucc = onToastSucc
app.config.globalProperties.onToastFail = onToastFail
app.config.globalProperties.formatMoney = formatMoney
app.config.globalProperties.validPhone = validPhone
app.config.globalProperties.parseTime = parseTime
app.config.globalProperties.formatValue = formatValue
app.config.globalProperties.updateAdClick = updateAdClick
app.config.globalProperties.$global = global
app.config.globalProperties.appLogin = appLogin
app.config.globalProperties.appGoodsDetail = appGoodsDetail
app.config.globalProperties.appOtherWebView = appOtherWebView
app.config.globalProperties.appOrderDetail = appOrderDetail
app.config.globalProperties.appTabBarController = appTabBarController
app.config.globalProperties.appGoBack = appGoBack
app.config.globalProperties.appGoPage = appGoPage
app.config.globalProperties.$productRouter = productRouter
app.config.globalProperties.$adRouter = adRouter
app.config.globalProperties.$goodsRouter = goodsRouter
app.config.globalProperties.$menuRouter = menuRouter
app.config.globalProperties.$funcRouter = funcRouter
app.config.globalProperties.$sendMessageToApp = sendMessageToApp
app.config.globalProperties.$receiveMessageFromApp = receiveMessageFromApp
app.config.globalProperties.$getAppStore = getAppStore
app.config.globalProperties.$toCart = toCart
app.config.globalProperties.$toServe = toServe
app.config.globalProperties.$toAddress = toAddress
app.config.globalProperties.$toSelectAddress = toSelectAddress
app.config.globalProperties.$toVideo = toVideo
app.config.globalProperties.$toSubmitOrder = toSubmitOrder
app.config.globalProperties.$toAddressAdd = toAddressAdd
app.use(router)
app.use(store)
app.use(vant)
app.use(Lazyload)
app.use(plugins)
// app.mount("#app");
let hasSend = []
let hasReceive = []
let sendFn = resolve => {
  let timerCount = 0
  let timer = setInterval(() => {
    hasReceive = [...hasReceive, ...hasSend]
    timerCount++
    // 获取当前环境
    const ua = navigator.userAgent
    if (
      hasReceive.includes('getAppChannel') &&
      hasReceive.includes('getKeyLoginResponse') &&
      hasReceive.includes('getAppStore') &&
      hasReceive.includes('appVersion')
    ) {
      clearInterval(timer)
      timer = null
      resolve()
    } else if (timerCount >= 10000) {
      // // 如果超过1000毫秒仍未完成，直接执行resolve
      clearInterval(timer)
      timer = null
      resolve()
    } else {
      if (!hasReceive.includes('getAppChannel')) {
        if (!hasSend.includes('getAppChannel')) {
          sendMessageToApp('getAppChannel', { url: location.href })
          hasSend.push('getAppChannel')
        }
      } else if (!hasReceive.includes('getKeyLoginResponse')) {
        // if (!hasReceive.includes("getKeyLoginResponse")) {
        if (!hasSend.includes('getKeyLoginResponse')) {
          sendMessageToApp('getKeyLoginResponse')
          hasSend.push('getKeyLoginResponse')
        }
      } else if (!hasReceive.includes('getAppStore')) {
        if (!hasSend.includes('getAppStore')) {
          sendMessageToApp('getAppStore')
          hasSend.push('getAppStore')
        }
      } else if (!hasReceive.includes('appVersion')) {
        if (!hasSend.includes('appVersion')) {
          sendMessageToApp('appVersion')
          hasSend.push('appVersion')
        }
      }
    }
  }, 1)
}


// 初始化-----------------------------------------
const init = async () => {
  // 如果不是App环境或者是协议展示页面，直接挂载不需要通信
  const ua = navigator.userAgent
  const currentPath = window.location.pathname
  if ((!ua.includes('qsh-flutter') && !ua.includes('qsh-uni')) || currentPath.includes('/agreement')) {
    app.mount('#app')
    return
  }
  

  // 注册 App 通信回调-----------------------------------------
  // 注册获取app的版本 审核版/正式版
  receiveMessageFromApp('getAppChannel', getAppChannel)
  // 注册一键登录获取token方法
  receiveMessageFromApp('oneKeyLoginResponse', oneKeyLoginResponse)
  // 获取上传的应用商店
  receiveMessageFromApp('getAppStore', getAppStore)
  // 获取版本号
  receiveMessageFromApp('appVersion', appVersion)
  // 告知app h5当前具体的页面路由和参数
  receiveMessageFromApp('getH5Url', getH5Url)
  // app告知h5 要刷新reloadFlag 用于刷新指定页面
  receiveMessageFromApp('reloadUrl', reloadUrl)
  // app告知h5 当前tabbar重新展示了 用于判断当前h5是否对应tabbar展示页 如果不符合则需要跳转
  receiveMessageFromApp('tabbarShow', tabbarShow)
  // app告知h5 某个tabbar需要根据条件刷新 刷新内容由h5具体内的refresh的回调决定 这个全局注册是没什么用的 只是防止未定义报错 页面需要使用时再重新注册
  receiveMessageFromApp('refreshWebView', refreshWebView)
  // app手势返回
  receiveMessageFromApp('h5GoBack', h5GoBack)
  // 获取bundleId
  receiveMessageFromApp('getBundleId', getBundleId)
  // 取消订单后刷新my页面更新订单数
  receiveMessageFromApp('refreshOrder', refreshOrder)
  // 切换tabbar关闭活动弹窗
  receiveMessageFromApp('sxgAdpopupShown', sxgAdpopupShown)
  // 息屏超过规定时间后刷新页面
  receiveMessageFromApp('receiveGlobalData', receiveGlobalData)


  // 等待 App 响应
  await new Promise(resolve => {
    hasSend = []
    hasReceive = []
    if (ua.includes('uni-app')) {
      // 判断是否是IOS
      if (ua.includes('iPhone')) {
        sendFn(resolve)
      } else {
        document.addEventListener('UniAppJSBridgeReady', sendFn.bind(null, resolve), {
          once: true
        })
      }
    } else {
      sendFn(resolve)
    }
  })
  
  mountFn()
}
init()


// 挂载应用
const mountFn = async () => {
  window.runJS_reloadPage = () => {
    router.go(0)
  }
  // 旧包没有的桥，或者不需要同步的桥 都可以放到这里 不需要放到sendFn
  // 获取bundleId
  sendMessageToApp('getBundleId')
  app.mount('#app')
}
