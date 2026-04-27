import request from '@/utils/request'
//活动查询（MK048）  
export const getLuckcyKioDetail = params => {
    return request({
        url: '/utd/gateway',
        method: 'post',
        data: { apiCode: 'MK048', ...params },
        loading: false
    })
}
//活动查询（MK049）  
export const submitLuckcyKio = params => {
    return request({
        url: '/utd/gateway',
        method: 'post',
        data: { apiCode: 'MK049', ...params },
        loading: false
    })
}
//查询（MK050）  
export const getLuckcyKioSuccess = params => {
    return request({
        url: '/utd/gateway',
        method: 'post',
        data: { apiCode: 'MK050', ...params },
        loading: false
    })
}