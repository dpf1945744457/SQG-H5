import request from '@/utils/request'
//列表
export function billList(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BL301', ...data},
    loading: true
  })
}

export function billDetail(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BL302', ...data},
    loading: true
  })
}
export function AutomaticRepayment(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BL303', ...data},
    loading: true
  })
}

// 查询用户权益
export function getChnlEquity(data) {
  return request({
    url: '/utd/credit/loan/chnl/equity',
    method: 'post',
    data,
    loading: true
  })
}