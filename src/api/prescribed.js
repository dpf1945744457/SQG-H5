import request from '@/utils/request'
import { anotherService } from '@/utils/request'
// 查询状态
export function loanInfo() {
  return request({
    url: '/utd/app/config/loan/info',
    method: 'get'
  })
}
// 修改状态为激活成功
export function bindCardSucc() {
  return request({
    url: '/utd/app/config/bindCard/succ',
    method: 'post'
  })
}
// 修改状态为审核中
export function vipSucc() {
  return request({
    url: '/utd/app/config/vip/succ',
    method: 'post'
  })
}

// 撞库
export function sunStrike(data) {
  return anotherService({
    url: '/mini/sun/strike',
    method: 'post',
    data,
    loading: true
  })
}

// 进件
export function sunPush(data) {
  return anotherService({
    url: '/mini/sun/push',
    method: 'post',
    data,
    loading: true
  })
}

// 获取用户信息
export function quotaInfo(data) {
  return anotherService({
    url: '/mini/sun/getLoanInfo',
    method: 'post',
    data
  })
}

// H5地址
export function queryUrl(data) {
  return anotherService({
    url: '/mini/sun/queryUrl',
    method: 'post',
    data,
    loading: true
  })
}

// 还款计划
export function repayPlan(data) {
  return anotherService({
    url: '/mini/sun/repayPlan',
    method: 'post',
    data,
    loading: true
  })
}

// 渠道配置
export function getDictData(data) {
  return anotherService({
    url: '/open/channel/import/agreement/queryDictData',
    method: 'post',
    data,
    loading: true
  })
}
