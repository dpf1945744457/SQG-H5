const borrowMoneyRoutes = [
  {
    path: '/borrow-money',
    name: 'borrowMoney',
    meta: {
      index: 9
    },
    component: () => import('@/views/borrowMoney/Index.vue')
  },
  {
    path: '/borrow-money-detail',
    name: 'borrowMoneyDetail',
    meta: {
      index: 10,
      keepAlive: 1,
      keepRemove: 'borrowMoney'
    },
    component: () => import('@/views/borrowMoney/Detail.vue')
  },
  {
    path: '/borrow-money-finish',
    name: 'borrowMoneyFinish',
    meta: {
      index: 11
    },
    component: () => import('@/views/borrowMoney/Finish.vue')
  }
]
export default borrowMoneyRoutes