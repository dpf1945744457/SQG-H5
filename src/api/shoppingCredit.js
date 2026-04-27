import request from '@/utils/request'


/**
 * 购物金列表
 * customerId: 用户ID
 */
export function couponRecordListByUserApi(data) {
  return request({
    url: `/utd/coupon/record/user`,
    method: 'post',
    data: data
  })
}
// 活动专区商品列表
export function courtesyActivityPointGoodsListApi(params) {
  return request({
    url: `/utd/pointGoods/list/activity`,
    method: 'get',
    params
  })
}
// export function complaintAddApi(data) {
//     return request({
//       url: '/utd/userComplaint/add',
//       method: 'post',
//       data
//     })
// }
