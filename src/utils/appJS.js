import { sendMessageToApp, receiveMessageFromApp } from '@/utils/appBridge'
// 登录
export const appLogin = () => {
  // uni.postMessage({
  //   data: {
  //     action: 'oneKeyLogin'
  //   }
  // })
  // localStorage.removeItem('sxg-adpopup-shown')
  sendMessageToApp('oneKeyLogin')
}
// 第三方页面
export const appOtherWebView = url => {
  // uni.postMessage({
  //   data: {
  //     action: 'otherWebView',
  //     data: { url }
  //   }
  // })
  sendMessageToApp('otherWebView', { url: url })
}
// 商品详情
export const appGoodsDetail = (spuId, regionType, preferentialType, cardType) => {
  // uni.postMessage({
  //   data: {
  //     action: 'goodsDetail',
  //     data: { spuId: spuId }
  //   }
  // })
  let params = { spuId: spuId }
  if (regionType) params.regionType = regionType
  if (preferentialType) params.preferentialType = preferentialType
  if (cardType) params.cardType = cardType
  // console.log(111, JSON.stringify(params, null, 2));
  
  sendMessageToApp('goodsDetail', params)
}
// 积分商品详情
export const appPointGoodsDetail = (pointProductId, isCardGift= false) => {
  let params = {}
  if(isCardGift) {
    params.spuId = pointProductId
  }else {
    params.pointProductId = pointProductId
  }
  // let params = { pointProductId: pointProductId }
  // console.log(111, JSON.stringify(params, null, 2));
  // return
  sendMessageToApp('pointGoodsDetail', params)
}
// tabbar页面
export const appTabBarController = (index, isReload, categoryId = '') => {
  // uni.postMessage({
  //   data: {
  //     action: 'tabBarController',
  //     data: { index: index }
  //   }
  // })
  // console.log(111, index);
  // console.log(222, isReload);
  // console.log(333, categoryId);
  // return
  isReload = isReload === true || isReload === 'Y' ? 'Y' : 'N'
  sendMessageToApp('tabBarController', { index: index, isReload, categoryId })
}
// tabbar页面 直接全部重新加载
export const appTabBarController2 = index => {
  // uni.postMessage({
  //   data: {
  //     action: 'tabBarController',
  //     data: { index: index }
  //   }
  // })
  sendMessageToApp('tabBarController2', { index: index })
}
// 订单详情
export const appOrderDetail = (orderId, orderType = '') => {
  // uni.postMessage({
  //   data: {
  //     action: 'orderDetail',
  //     data: { orderId: orderId }
  //   }
  // })
  sendMessageToApp('orderDetail', { orderId: orderId, orderType: orderType })
}
export const appGoBack = () => {
  // uni.postMessage({
  //   data: {
  //     action: 'goBack',
  //   }
  // })
  sendMessageToApp('goBack')
}

// 跳转app页面
export const appGoPage = url => {
  sendMessageToApp('goAppPage', { url: url })
}

const permissionFlutterMap = {
  'android.permission.CAMERA': 1,
  'android.permission.READ_CONTACTS': 2,
  'android.permission.microphone': 7
}

export const requestPermissions = permissions => {
  let ua = navigator.userAgent
  const isAndroid = ua.indexOf('Android') > -1 || ua.indexOf('Adr') > -1
  const isInApp = ua.includes('qsh-flutter') || ua.includes('qsh-uni')

  return new Promise((resolve, reject) => {
    if (isInApp && isAndroid) {  // App 环境 + 安卓系统
      // flutter要根据枚举来传数组 android.permission.CAMERA = 1
      if (ua.includes('qsh-flutter')) {
        let arr = []
        permissions.forEach(item => {
          arr.push(permissionFlutterMap[item])
        })
        permissions = arr
      }

      receiveMessageFromApp('requestPermissions', e => {
        if (e.result === 'Y') {
          resolve()
        } else {
          reject(new Error('获取权限失败, 请到手机设置开启'))
        }
      })
      sendMessageToApp('requestPermissions', { permissions })
    }
    else if(isAndroid) {   // 纯浏览器 + 安卓系统
      // 纯浏览器环境：使用浏览器原生 API
      if (permissions.includes('android.permission.CAMERA')) {
        // 请求摄像头权限
        navigator.mediaDevices.getUserMedia({ video: true })
          .then(stream => {
            stream.getTracks().forEach(track => track.stop())
            resolve()
          })
          .catch(error => {
            reject(new Error('获取摄像头权限失败'))
          })
      }else {
        resolve()
      }
    }
    else {  // 其他情况（iOS 或 PC）
      resolve()
    }
  })
}
