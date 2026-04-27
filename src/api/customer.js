import request from '@/utils/request'

// 提交人脸识别信息
export function saveCustFace(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF005', ...data},
    loading: true
  })
}
// 提交基础信息
export function saveCustInfo(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF006', ...data},
    loading: true
  })
}

// 账户注销
export function accountCancel() {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BA010'},
    loading: true
  })
}
// 恰客授信额度
export function creditQuota(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BL001', ...data }
  })
}
// 平台授信额度
export function creditQuota2(data) {
  if(data && (data.id == 'undefined' || data.id == undefined)) data.id = 2
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BL101', ...data }
  })
}
// 卡券
export function cardPwdList(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS008', ...data }
  })
}
// 获取卡密短信
export function smsCardPwd(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'BA016', ...data }
  })
}
// 获取卡密明文信息
export function pwdPlaintext(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS009', ...data }
  })
}
// 获取积分
export function getIntegral(data) {
  /* return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF007', ...data }
  }) */
}
// 获取签到数据
export function getIntegralSign(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF009', ...data }
  })
}
// 获取积分
export function listIntegralDetail(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF008', ...data }
  })
}
// 获取签到数据
export function submitSign(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF010', ...data },
    loading: true
  })
}
// 提交通讯录讯息
export function saveContacts(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF011', ...data }
  })
}
// 获取产品额度
export function getProductQuota(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'SF012', ...data }
  })
}

// 获取默认地址
export function getDefaultAddr(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS036', ...data }
  })
}