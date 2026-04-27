const orderRoutes = [
  {
    path: '/order-apply',
    name: 'OrderApply',
    meta: {
      index: 10
    },
    component: () => import('@/views/order/Apply.vue')
  },
  {
    path: '/order-info',
    name: 'OrderInfo',
    meta: {
      index: 11
    },
    component: () => import('@/views/order/Info.vue')
  },
  {
    path: '/order-result',
    name: 'OrderResult',
    meta: {
      index: 12
    },
    component: () => import('@/views/order/Result.vue')
  },
  {
    path: '/order-finish',
    name: 'OrderFinish',
    meta: {
      index: 13
    },
    component: () => import('@/views/order/Finish.vue')
  },
]
export default orderRoutes