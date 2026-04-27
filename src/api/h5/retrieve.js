import request from '@/utils/request'
export function getRetrieve(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'AP224', ...data}
  })
}
export function getEcardInfo(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'AP225', ...data},
    loading: true
  })
}
// 回收提交
export function submitRetrieve(data) {
  return request({
    url: '/utd/gateway',
    method: 'post',
    data: { apiCode: 'AP226', ...data},
    loading: true
  })
}