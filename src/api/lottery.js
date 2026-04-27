import request from '@/utils/request'

// 转盘奖品列表
export function getprizeList(levelId) {
    return request({
        url: `/utd/lottery/prizeList/${levelId}`,
        method: 'get',
        loading: false
    })
}
// 阶级列表
export function getlevelList() {
    return request({
        url: `/utd/lottery/levelList`,
        method: 'get',
        loading: false
    })
}

// 开始抽奖
export function startPrize(levelId) {
    return request({
        url: `/utd/lottery/start/prize/${levelId}`,
        method: 'get',
        loading: false
    })
}


// 预下单页面
export function orderPre(recordId) {
    return request({
        url: `/utd/lottery/prize/orderPre/${recordId}`,
        method: 'get',
        loading: false
    })
}

// 我的奖品列表
export const myPrizeList = (data) => {
    return request({
        url: "/utd/lottery/myPrizeList",
        method: "post",
        data: data
    });
};

// 订单页面确认领取
export const orderConfirm = (data) => {
    return request({
        url: "/utd/lottery/prize/orderConfirm",
        method: "post",
        data: data
    });
};

//广播滚动显示中奖记录
export function scrollPrizeList() {
    return request({
        url: `/utd/lottery/scroll/prizeList`,
        method: 'get',
        loading: false
    })
}

export const getDefaultAddress = () => {
    return request({
        url: '/utd/gateway',
        method: 'post',
        data: { apiCode: 'MS036' },
        loading: false
    })
}