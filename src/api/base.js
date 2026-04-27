import request from '@/utils/request'
import { anotherService } from '@/utils/request'

// 获取短信验证码
export function smsCode(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BA002', ...data }
  })
}
// 广告
export function getAdList(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BA006', ...data },
    cache: true
  })
}
// 广告点击
export function updateAdClick(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BA007', ...data }
  })
}
// 文件上传
export function uploadBase64(data) {
  return request({
    url: '/utd/file/base64',
    method: 'post',
    data: { apiCode: 'BA004', ...data },
    loading: true
  })
}

// 实名次数校验
export function countValid() {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BA009' }
  })
}

// ocr识别
export function ocrSubmit(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'UC004', ...data },
    loading: true
  })
}
export function submitPvUv(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BA012', ...data }
  })
}
export function submitPvUvProduct(data) {
  return anotherService({
    url: '/product/visitLogs',
    method: 'post',
    data
  })
}

export function submitNewPvUvProduct(data) {
  return anotherService({
    url: '/product/visitLogs/new',
    method: 'post',
    data
  })
}

export function channelLogs(data) {
  return anotherService({
    url: '/product/channel/logs',
    method: 'post',
    data
  })
}
// 搜索
export function keywordsSearch(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS007', ...data }
  })
}
// 获取配置参数
export function getConfing(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BA019', ...data }
  })
}

// 获取协议内容
export function getAgreenment(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'UC010', ...data }
  })
}

// 获取最新app版本信息
export function reqAppVersion(params) {
  return request({
    url: '/utd/app/config/version/latest',
    method: 'get',
    params
  })
}

// 获取分转协议内容
export function getChannelProtocol(data) {
  return request({
    url: '/utd/credit/loan/chnl/protocol',
    method: 'post',
    data
  })
}
