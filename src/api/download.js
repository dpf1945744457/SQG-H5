// 前置开卡
import request from '@/utils/request'


// 用户登录信息-----------------------------------
export function getUserDownloadIsAuthApi() {
  return request({
    url: `/utd/userComplaint/getUserInfo`,
    method: 'get'
  })
}


// 用户登录信息-----------------------------------
export function getDecryptldCardApi(data) {
  return request({
    url: `/utd/userComplaint/decryptIdcard`,
    method: 'get',
    params: data
  })
}