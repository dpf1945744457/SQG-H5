import request from '@/utils/request'

// 获取会员首页(旧)
export function getMemberInfo(data) { 
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI201', ...data }
  })
}

// 获取会员首页(新接口)
export function getMemberTwoInfo() { 
  return request({
    url: '/utd/vip/product/list',
    method: 'post',
  })
}

// 会员购买提交(旧)
export function submitMemberOrder(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI203', ...data },
    loading: true
  })
}

// 会员购买提交(新)
export function submitMemberTwoOrder(data) {
  return request({
    url: '/utd/vip/order/submit',
    method: 'post',
    data,
    loading: true
  })
}

// 创建会员订单(旧)
export function createMemberOrder(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI212', ...data },
    loading: true
  })
}

// 创建会员订单(新)
export function createMemberTwoOrder(data) {
  return request({
    url: '/utd/vip/order/create',
    method: 'post',
    data,
    loading: true
  })
}

// 获取会员收银台信息
export function payVipProduct(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI202', ...data },
    loading: true
  })
}
// 会员购买提交
export function getBuyUrl(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI202', ...data },
    loading: true
  })
}

//会员权益获取
export function getEuqityProduct(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI008', ...data },
    loading: true
  })
}

export function submitEuqityOrder(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI102', ...data },
    loading: true
  })
}

export function euqityOrderList(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI001', ...data }
  })
}
export function getEuqityOrder(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI009', ...data },
    loading: true
  })
}
// 查看卡密
export function euqityOrder(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI009', ...data },
    loading: true
  })
}
//提交
export function submitReturn(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI205', ...data },
    loading: true
  })
}

// 是否需要弹框
export function getMemberConfig(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS010', ...data }
  })
}

// 获取会员专区数据
export function getMemberView(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI211', ...data },
    loading: true
  })
}

// 获取入会礼和0元购数据
export function getPreferential(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI217', ...data },
    loading: true
  })
}
// 会员入会礼提交(VI222)
export function submitMember(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI222', ...data },
    loading: true
  })
}
// 会员入会礼列表(VI224)
export function getMemberList(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI224', ...data },
    loading: false
  })
}
// 兑换奖品(VI223)
export function submitCard(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI223', ...data },
    loading: true
  })
}
// 是否有奖品地址(VI225)
export function getAddressGift(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI225', ...data },
    loading: true
  })
}
// 根据类型查询入会礼/0元购(VI227)
export function getGiftData(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI227', ...data },
    loading: false
  })
}
// 获取开卡礼，0元购次数配置
export function getActivitiesNum(key) {
  return request({
    url: `/utd/app/config/config/value/${key}`,
    method: 'get',
    loading: false
  })
}

// 鸡蛋兑换
export function submitEgg(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'HP004', ...data },
    loading: true
  })
}

// 查询鸡蛋商品
export function queryEgg(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'HP003',...data },
    loading: true
  })
}