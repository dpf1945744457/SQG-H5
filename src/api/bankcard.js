import request from '@/utils/request'
// 获取银行卡列表(旧)
export function bankCardList(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS041', ...data},
    loading: true
  })
}
// 获取银行卡列表(新的接口)
export function bankCardTWOList(data) {
    return request({
      url: '/utd/bankcard/list',
      method: 'post',
      data,
      loading: true
    })
  }
// 获取验证码 已经用不上了 因为绑卡是特殊的 绑卡会自动发送验证码 但是去掉会引起jpom报错
export function getBankSmsCode(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS043', ...data},
    loading: true
  })
}
// 首次绑卡(旧)
export function saveBankCard(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS043', ...data},
    loading: true
  })
}
// 首次绑卡 发送验证码(新)
export function saveBankTWOCard(data) {
  return request({
    url: '/utd/bankcard/send/code',
    method: 'post',
    data,
    loading: true
  })
}
// 多绑绑卡
export function saveBankCardMul(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS053', ...data},
    loading: true
  })
}

// 绑卡提交(旧)
export function saveBindCard(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS048', ...data},
    loading: true
  })
}

// 绑卡提交(新)
export function saveBindTWOCard(data) {
  return request({
    url: '/utd/bankcard/submit/code',
    method: 'post',
    data,
    loading: true
  })
}
// 删除提交
export function delBankCard(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS045', ...data},
    loading: true
  })
}

// 获取银行名称
export function getBankName(data) {
  return request({
    url: '/utd/gateway',
    method: 'post', 
    data: { apiCode: 'MS049', ...data}
  })
}