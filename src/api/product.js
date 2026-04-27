import request from '@/utils/request'
import { anotherService } from '@/utils/request'

// 获取列表
export function listProduct(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF051', ...data },
    cache: true
  })
}
// 展示区产品列表
export function getListProduct(data) {
  return anotherService({
    url: '/product/list',
    method: 'post',
    data
  })
}
// 获取产品协议内容
export function productAgreement(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF052', ...data }
  })
}
// 获取产品图文描述
export function productContent(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF053', ...data }
  })
}
// 产品图文
export function getProductContent(data) {
  return anotherService({
    url: '/product/detail',
    method: 'post',
    data
  })
}
// 全流程
export function getProductQuota(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF207', ...data },
    loading: true
  })
}
// 获取联登半流程产品的申请情况
export function halfProductApplyData(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF210', ...data }
  })
}
// 半流程订单查询
export function getHalfProductApplyData(data) {
  return anotherService({
    url: '/product/orderHalfQuery',
    method: 'post',
    data
  })
}
export function getProductLoanUrl(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'UC007', ...data }
  })
}
export function getProductRepayUrl(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'UC008', ...data }
  })
}
// 获取申请列表
// export function reqGetProductList(data) {
//   return request({
//     url: '/utd/gateway',
//     method: 'post',
//     data: { apiCode: 'UC138', ...data },
//     loading: true
//   })
// }

export function reqGetProductList(data) {
  return anotherService({
    url: '/product/guide/product',
    method: 'post',
    data,
    loading: true
  })
}

// 查询申请列表各状态数量
export function reqGetProductStatus(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'UC142', ...data },
    loading: true
  })
}
// 查询申请记录
export function getRecordList(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'UC143', ...data },
    loading: true
  })
}
