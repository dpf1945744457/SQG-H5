import request from '@/utils/request'

// 1.5.18.1	订单查询
export function listOrders(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: data
  })
}

// 1.5.18.2	产品查询
export function selectProduct(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI007', ...data }
  })
}

// 1.5.18.3	话费充值
export function chargePhone(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI102', ...data },
    loading: true
  })
}

// 1.5.18.4	手机运营商与归属地查询
export function checkTelephone(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI101', ...data }
  })
}