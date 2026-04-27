import request from '@/utils/request'

// 获取提额项目列表
export const GET_PROJECT_LIST = params => {
    return request({
        url: '/utd/gateway',
        method: 'post',
        data: { apiCode: 'RC001', ...params },
        loading: true
    })
}

// 去提额
export const GET_PROJECT_LIFT = params => {
    return request({
        url: '/utd/gateway',
        method: 'post',
        data: { apiCode: 'RC003', ...params },
        loading: true
    })
}

// 获取产品额度
export const GET_PRODUCT_QUOTA = params => {
    return request({
        url: `${prefix}/gateway`,
        method: 'POST',
        data: {
            apiCode: 'SF012',
            ...params
        },
        loading: true
    })
};