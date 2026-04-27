import request from '@/utils/request'
import { anotherService } from '@/utils/request'
// 积分中心模块------------------------------------


// 获取收银台
export const payPointsProduct = (data) => {
  return request({
      url: '/utd/pointOrder/cashier',
      method: 'get',
      params: data
  })
}


// 发起支付
export const postPointOrderPay = (data) => {
  return request({
      url: '/utd/pointOrder/pay',
      method: 'post',
      data: data
  })
}


// 订单状态角标
export const getPointOrderStatusCount = (data) => {
  return request({
      url: '/utd/pointOrder/getOrderStatusCount',
      method: 'get',
      params: data
  })
}