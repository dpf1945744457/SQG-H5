import store from '@/store'
import router from '@/router'
import { Dialog } from 'vant'
import { pvuvInside, pvuvInsideProduct } from '@/utils/pvuv'
import { getAppStore, getAppVersion } from '@/utils/auth'
import { appLogin, appOtherWebView, appGoodsDetail, appTabBarController, appGoPage } from './appJS'
import { sendMessageToApp } from '@/utils/appBridge'
import { isMenuPath, urlParamsObject } from './common'
import global from '@/constant/Global'
import { submitJoinOrder } from '@/utils/join'
import { useUserStore } from '@/stores'
// 产品跳转
export const productRouter = product => {
  const user = useUserStore().info
  if (user) {
    if (product?.isCredit === 'Y' && user.flow !== 'FINISH') {
      creditFun(user)
      return
    }
    if (product.type === 'H5') {
      sendMessageToApp('otherWebView', {
        url: product.link
      })
      // pv+uv记录
      // pvuvInside(product.id, user.id)
      pvuvInsideProduct(product.id, user.id)
    } else if (product.type === 'FORM') {
      router.push({
        path: '/order-apply',
        params: { productId: product.id }
      })
    } else if (product.type === 'JOIN') {
      router.push({
        path: '/product/detail',
        query: { productId: product.id ? product.id : product.productId }
      })
    } else if (product.type === 'JOIN_ONLY') {
      submitJoinOrder(product)
    } else if (product.type === 'JOIN_WHOLE') {
      router.push({
        path: '/product/whole-detail',
        query: { productId: product.id }
      })
    } else if (product.type === 'CASH_LOAN_SXG') {
      router.push({ path: '/cash-loan' })
    } else if (product.type === 'CASH_LOAN_SELF') {
      router.push({
        path: '/cash-loan2',
        query: { productId: product.id }
      })
    } else if (product.type === 'CREDIT_BILL') {
      // 消费分期产品推荐页先
      /* appTabBarController("/product/recommend"); */
      router.push({ path: '/product/recommend' })
    }
  } else {
    appLogin()
  }
}
export const creditFun = user => {
  Dialog.confirm({
    title: '提示',
    message: '该产品需要您完成授信后才可以申请。',
    confirmButtonText: '前往授信'
  })
    .then(() => {
      router.push({
        path: user.flow === 'INFO' ? '/cust-info-result' : '/credit-facilities'
      })
    })
    .catch(() => {
      // on cancel
    })
}
// 广告跳转
export const adRouter = (item, sortRule = null) => {
  const user = useUserStore().info
  // console.log('adRouter=========>', JSON.stringify(item, null, 2));
  // return
  if (user) {
    if (item.urlType === 'IN_URL') {
      if (item.queryType === 'PRODUCT') {
        productRouter(item.product)
      } else if (item.queryType === 'GOODS') {
        // 跳转APP
        if (!item.queryTypeValue.includes(',')) {
          appGoodsDetail(item.queryTypeValue)
        } else {
          router.push({
            path: '/block/byIds',
            query: {
              ids: item.queryTypeValue,
              sortRule: sortRule === '' ? sortRule : null
            }
          })
        }
      } else if (item.queryType === 'CATEGORY') {
        // 跳转分类
        const queryTypeValue = item.queryTypeValue.split(',')
        router.push({
          path: '/goods-list',
          query: { categoryId: queryTypeValue[queryTypeValue.length - 1] }
        })
      } else if (item.queryType === 'CUSTOM') {
        // const url = isMenuPath(item.url) // 菜单页
        // if (url) {
        //   appTabBarController(url)
        // } else {
        //   const query = urlParamsObject(item.url)
        //   router.push({path: item.url, query })
        // }
        if (item.url === '/themeActivities/carnival') {
          sendMessageToApp('jumpPage', { jumpUrl: item.url })
        }
        const query = urlParamsObject(item.url)
        router.push({ path: item.url, query })
      } else if (item.queryType === 'MARKETING') {
        // 营销活动
        toActivity(item)
      }
    } else if (item.urlType === 'OUT_URL') {
      appOtherWebView(item.url)
    }
  } else {
    appLogin()
  }
}
// 功能组跳转
export const funcRouter = (item, isReplace, hasBuy, hasVip) => {
  // console.log('funcRouter=========>', JSON.stringify(item, null, 2));
  // console.log(isMenuPath(item.linkTypeValue))
  // return
  const user = useUserStore().info
  const routerFn = isReplace ? router.replace : router.push
  if (user) {
    if (item.funcType === 'IN') {
      if (item.linkType === 'PRODUCT') {
        productRouter(item.product)
      } else if (item.linkType === 'SPU') {
        // 跳转APP
        if (item.funcValues.length === 1) {
          appGoodsDetail(item.funcValues[0].relationId)
        } else {
          routerFn({
            path: '/block/byIds',
            query: {
              ids: item.funcValues.map(item => item.relationId).join(',')
            }
          })
        }
      } else if (item.linkType === 'CATEGORY') {
        // 跳转分类
        const funcValues = item.funcValues[0].relationId.split(',')
        routerFn({
          path: '/goods-list',
          query: { categoryId: funcValues[funcValues.length - 1] }
        })
      } else if (item.linkType === 'CUSTOM') {
        const url = isMenuPath(item.linkTypeValue) // 菜单页
        // console.log(99999999999999, url);
        // return
        if (url) {
          appTabBarController(url)
        } else {
          if (user) {
            if (item.linkTypeValue === '/prescribedAmount') {
              sendMessageToApp('jumpPage', { jumpUrl: item.linkTypeValue })
            }
            const query = urlParamsObject(item.linkTypeValue)
            routerFn({ path: item.linkTypeValue, query })
          } else {
            appLogin()
          }
        }
      } else if (item.linkType === 'APPVIEW') {
        // app页面
        // JsBridge.callHandler(item.linkTypeValue,
        //   () => {})
        appGoPage(item.linkTypeValue)
      } else if (item.linkType === 'VIRTUAL') {
        // 权益购买
        routerFn({
          path: '/member/equity-buy',
          query: { id: item.linkTypeValue, hasBuy: hasBuy, hasVip: hasVip }
        })
      } else if (item.linkType === 'TELE') {
        // 权益购买
        routerFn({ path: '/telephone' })
      } else if (item.linkType === 'MARKETING') {
        // 营销活动
        toActivity(item, isReplace)
      }
    } else if (item.funcType === 'OUT' || item.funcType === 'OUT_WANH') {
      appOtherWebView(item.linkTypeValue)
    }
  } else {
    appLogin()
  }
}
export const toActivity = (item, isReplace) => {
  const user = useUserStore().info
  const routerFn = isReplace ? router.replace : router.push
  if (user) {
    if (item.product.type === global.activity.BLINDBOX) {
      routerFn({ path: '/activity/blindBox', query: item.product })
      return
    }
    if (item.product.type === global.activity.BIGWHEEL) {
      routerFn({ path: '/activity/bigWheel', query: item.product })
      return
    }
    if (item.product.type === global.activity.TREASURES) {
      routerFn({ path: '/activity/integral/treasure', query: item.product })
      return
    }
    if (item.product.type === global.activity.THEME) {
      routerFn({ path: '/activity/theme/activity', query: item.product })
      return
    }
  } else {
    appLogin()
  }
}
// 商品详情页
// export const goodsRouter = (item) => {
//   appGoodsDetail(item.spuId)
// }
// 商品详情页
export const goodsRouter = item => {
  // const user = useUserStore().info;
  // if (user) {
  //   appGoodsDetail(item.spuId, item.regionType || "", item.preferentialType || "", item.cardType || "");
  // } else {
  //   appLogin();
  // }
  const spuId = item.spuId
  const regionType = item.regionType || ''
  const preferentialType = item.preferentialType || ''
  const cardType = item.cardType || ''
  appGoodsDetail(spuId, regionType, preferentialType, cardType)
}
// 菜单页
export const menuRouter = (path, replace) => {
  const url = isMenuPath(path) // 菜单页
  if (url) {
    appTabBarController(url)
  } else {
    if (replace) {
      // replace
      router.replace({ name: path })
    } else {
      router.push(path)
    }
  }
}

// 跳转客服
export const toServe = () => {
  const user = useUserStore().info
  // 关闭联系客服悬浮按钮
  useUserStore().offFloatBtn = false
  if (user) {
    router.push({
      path: '/iframe-view/chatlink',
      query: { groupid: global.SERVICES_GROUPID }
    })
  } else {
    appLogin()
  }
}
// 跳转购物车
export const toCart = () => {
  const user = useUserStore().info
  if (user) {
    sendMessageToApp('myCart')
  } else {
    appLogin()
  }
}
// 跳转管理收货地址
// export const toAddress = () => {
//   const user = useUserStore().info;
//   if (user) {
//     sendMessageToApp("goAppPage", { url: "/pages/address/list" },);
//   } else {
//     appLogin();
//   }
// };
// export const toSelectAddress = () => {
//   const user = useUserStore().info;
//   if (user) {
//       sendMessageToApp("goAppPage", {
//         url: "/pages/address/list",
//         query: { type: "select" },
//       });

//   } else {
//     appLogin();
//   }
// };
// 去新增地址
// export const toAddressAdd = () => {
//   const user = useUserStore().info;
//   if (user) {
//     sendMessageToApp("goAppPage", {
//       url: "/pages/address/add"
//     });
//   } else {
//     appLogin();
//   }
// };

export const toAddress = () => {
  const user = useUserStore().info
  if (user) {
    sendMessageToApp('getAddress')
  } else {
    appLogin()
  }
}
export const toSelectAddress = () => {
  const user = useUserStore().info
  if (user) {
    sendMessageToApp('getAddress')
  } else {
    appLogin()
  }
}
// 去新增地址
export const toAddressAdd = () => {
  const user = useUserStore().info
  if (user) {
    sendMessageToApp('getAddress')
  } else {
    appLogin()
  }
}

export const toVideo = () => {
  const user = useUserStore().info
  if (user) {
    if (global.appVersionNum >= 403 && !(getAppStore() == 'XM' && getAppVersion() == 'VERIFY')) {
      appGoPage('/pages/ad/video')
    } else {
      appGoPage('/pages/ad/uni_ad')
    }
  } else {
    appLogin()
  }
}
export const toSubmitOrder = () => {
  const user = useUserStore().info
  if (user) {
    sendMessageToApp('submitOrder')
  } else {
    appLogin()
  }
}
