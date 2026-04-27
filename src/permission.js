import router from './router'
import store from './store'
import { getToken, getUserInfo } from '@/utils/auth'
import { sendMessageToApp } from '@/utils/appBridge'
import { useUserStore } from '@/stores'
let previousRoute = null

// ⭐ 路由跳转前完的处理
router.beforeEach((to, from, next) => {
  previousRoute = from
  if (to.path === '/cust-info-result' || to.path === '/credit-facilities') {  // 授信返回处理
    if (from.path === '/cashier') {
      // 返回收银台
      sessionStorage.setItem(
        'backUrl',
        '/cashier?orderId=' +
          from.query.orderId +
          (from.query.orderSource ? '&orderSource=' + from.query.orderSource : '')
      )
    } else if (from.path === '/cash-loan' || from.path === '/cash-loan2') {
      // 返回悦享付
      sessionStorage.setItem('backUrl', from.path)
    } else {
      if (sessionStorage.getItem('backUrl')) {
        sessionStorage.removeItem('backUrl')
      }
    }
  }


  // 下载页白名单
  const whiteList = [
    '/download/product',
    '/download/register',
    '/download/Pass',
    '/download/EcommerceChannels',
    '/download/SMSChannel'
  ];
  const userStore = useUserStore();
  const token = getToken();
  if (token && !whiteList.includes(to.path)) {  // 用户已登录且访问非白名单页面
    if (!userStore.info) {
      const userInfo = getUserInfo();
      if (userInfo) {
        userStore.SET_USER(userInfo);
      }
    }
  }
  
  // 所有情况都放行
  next();
})
// ⭐ 路由跳转完成后的处理（在这里发送 jumpPage 消息）
router.afterEach((to, from) => { 
  const shouldSkip = window.__skipNextJumpPage
  if (shouldSkip) {
    window.__skipNextJumpPage = false
    return
  }

  const jumpPageList = [
    '/base-search',
    '/activity/goodsListByRegionType'
  ]
  if (from.path === '/base-search' && to.path === '/goods/classify') {  // 搜索页返回分类页
    sendMessageToApp('jumpPage', { jumpUrl: to.path, query: { twoPageBack: true, ...to.query } })
  }
  else if (from.path !== '/' || jumpPageList.includes(to.path)) {
    sendMessageToApp('jumpPage', { jumpUrl: to.path, query: to.query })
  }
})



export function getPreviousRoute() {
  return previousRoute
}
