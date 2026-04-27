import { joinOrderProduct } from '@/api/order'
import { sendMessageToApp } from '@/utils/appBridge'
import { Toast } from 'vant'
export const submitJoinOrder = product => {
  joinOrderProduct(product).then(res => {
    // 0失败 1成功
    if (res.data.code === 1) {
      // console.log(222, JSON.stringify(res.data, null, 2));
      // return
      sendMessageToApp('otherWebView', {
        url: res.data.link
      })
    } else {
      Toast('已注册')
    }
  })
}
