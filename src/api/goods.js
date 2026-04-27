import request from '@/utils/request'
// 分类列表
export function goodsList(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS001', ...data }
  })
}
// 分类列表
export function categoryList(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS003', ...data },
    cache: true
  })
}
// 分类列表
export function subCategoryGoods(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MM002', ...data },
    loading: true
  })
}
// 区域商品
export function regionGoods(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MM003', ...data },
    cache: true
  })
}
// 入会礼或0元购物商品
export function preferentialGoods(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'VI218', ...data }
  })
}
// 商品订单状态
export function orderState(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS105', ...data }
  })
}

// 卡密回收
export function getRetrieve(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS011', ...data }
  })
}
// 回收提交
export function submitRetrieve(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS012', ...data },
    loading: true
  })
}
export function LogRetrieve(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS013', ...data },
    loading: true
  })
}
// 线下发货
export function cardDelivery(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS014', ...data },
    loading: true
  })
}

// 按照分类获取产品
export function GET_PRODUCT_LIST(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'MS015', ...data },
    loading: true
  })
}

// 活动区域商品
export function getHomePageSpu(data) {
  return request({
    url: '/utd/app/config/home/page/spu',
    method: 'post',
    data,
    cache: true
  })
}

// 商品列表二级分类
export function reqGetRegionType(religionType) {
  return request({
    url: `/utd/app/config/category/list/${religionType}`,
    method: 'get'
  })
}

// 商品列表
export function getSpuList(data) {
  return request({
    url: '/utd/app/config/religion/spuList',
    method: 'post',
    data
  })
}
