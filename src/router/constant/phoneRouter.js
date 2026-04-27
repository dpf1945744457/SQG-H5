const phoneRoutes = [
  // 话费充值
  {
    path: '/telephone',
    name: 'Telephone',
    meta: {
      index: 60
    },
    component: () => import('@/views/phonePay/Index.vue')
  },
  //  手机充值
  {
    path: '/telephone/recharge',
    name: 'Recharge',
    meta: {
      index: 61
    },
    component: () => import('@/views/phonePay/recharge/Index.vue')
  },
  // 完成结果
  {
    path: '/telephone/result',
    name: 'Result',
    meta: {
      index: 62
    },
    component: () => import('@/views/phonePay/result/Index.vue')
  }
]

export default phoneRoutes