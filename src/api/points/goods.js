import request from '@/utils/request'
import { anotherService } from '@/utils/request'


// 积分兑换比例
export function getPointDeductApi() {
  return request({
    url: '/utd/pointGoods/deduct',
    method: 'get'
  })
}

// 兑换商品列表（首页积分商品列表）
export function homePointsGoodsListApi(data) {
    return request({
      url: '/utd/pointGoods/list/redeem',
      method: 'get',
      params: data,
    //   cache: true
    })
}

// 积分商品列表（除首页外的分类商品列表）
export function homeCategoryGoodsListApi(data) {
    return request({
      url: '/utd/pointGoods/list/reward',
      method: 'get',
      params: data
    })
}

// 积分兑换产品列表
export function freeRedeemGoodsListApi(data) {
  return request({
    url: '/utd/pointGoods/list/freeRedeem',
    method: 'get',
    params: data
  })
}

// 积分筛选列表
export function pointRangeListApi(data) {
  return request({
    url: '/utd/pointGoods/pointRange',
    method: 'get',
    params: data
  })
}

// 搜索页面商品接口
export function searchGoodsListApi(data) {
  return request({
    url: '/utd/pointGoods/list/keywords',
    method: 'post',
    data: data
  })
}

// 开卡礼列表
export function cardGiftListApi(data) {
  return request({
    url: '/utd/pointGoods/list/cardGift',
    method: 'get',
    params: data
  })
}

// 开卡礼详情
export function cardGiftDetailApi(data) {
  return request({
    url: '/utd/pointGoods/detail/cardGift',
    method: 'get',
    params: data
  })
}