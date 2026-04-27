import request from '@/utils/request'
import { anotherService } from '@/utils/request'
// 获取APP菜单列表
export function GET_TABBAR_LIST(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BA015', ...data }
  })
}
// 功能组
export function getFunGroup(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MM004', ...data },
    cache: true
  })
}
// 消息列表
export function getMessageList(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MM006', ...data },
    // cache: true
  })
}

export function version() {
  return anotherService({
    url: '/config/version',
    method: 'get'
  })
}

// 新------------------------------------------
// 获取开卡礼和0元购
export function getHomeOpenGiftWithZeroBuyApi() {
  return request({
    url: `/utd/vip/product/privilege/list`,
    method: 'post'
  })
}
