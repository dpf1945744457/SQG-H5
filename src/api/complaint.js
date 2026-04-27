import request from '@/utils/request'


// 上传图片接口
export function uploadImageApi(data) {
  // apiCode: 'BA005'
  return request({
    url: '/utd/file/upload',
    method: 'post',
    data
  })
}

/**
 * 意见反馈提交
 * complaintPhone：投诉电话
 * complaintType：投诉类型  1-建议与需求 2-使用故障 3-投诉 4-商品问题 5-付款问题 6-其他）
 * complaintTypeName： 投诉类型名称
 * complaintContent：投诉内容
 * picture：投诉图片
 */
export function complaintAddApi(data) {
    return request({
      url: '/utd/userComplaint/add',
      method: 'post',
      data
    })
}
// 商品列表二级分类
// export function reqGetRegionType(religionType) {
//   return request({
//     url: `/utd/app/config/category/list/${religionType}`,
//     method: 'get'
//   })
// }

