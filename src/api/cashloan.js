import request from '@/utils/request'
//现金订单列表
export function listOrder(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BL016', ...data }
  })
}
// 获取url
export function getUrl(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BL014', ...data},
    loading: true
  })
}