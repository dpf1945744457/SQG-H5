import request from '@/utils/request'
// 获取会员收银台信息
export function payVipProduct(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI202', ...data},
    loading: true
  })
}