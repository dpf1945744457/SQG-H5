// 大转盘路由
const turntableRouter = [
    {
        path: '/turntable',
        name: 'Turntable',
        component: () => import('@/views/turntable/index.vue'),
        meta: {
            title: '大转盘'
        }
    },
    {
        path: '/myPrize',
        name: 'myPrize',
        component: () => import('@/views/turntable/myPrize.vue'),
        meta: {
            title: '我的奖品'
        }
    },
    {
        path: '/confirmOrder',
        name: 'confirmOrder',
        component: () => import('@/views/turntable/confirmOrder.vue'),
        meta: {
            title: '确认订单'
        }
    }
];


export default turntableRouter;