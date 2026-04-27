import request from '@/utils/request'

/**
 * 检查是否需要实名认证和人脸识别(SF023)
 * @param {Object} data 请求参数
 */
export function checkIdentityAuthNeed(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF023', ...data },
    loading: true
  })
}

/**
 * 获取法大大跳转链接(UC064)
 * @param {Object} data 请求参数
 */
export function getFdAuthUrl(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'UC064', ...data },
    loading: true
  })
}

// 获取认证链接
export function getOtherAuthUrl(data) {
  return request({
    url: '/utd/credit/loan/chnl/faceid',
    method: 'post',
    data: data,
    loading: true
  })
}

/**
 * 查询认证结果(UC003)
 * @param {Object} data 请求参数
 */
export function getAuthResult(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'UC003', ...data },
    loading: true
  })
} 