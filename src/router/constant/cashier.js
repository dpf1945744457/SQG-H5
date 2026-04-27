const cashierRoutes = [
  {
    path: '/cashier',
    name: 'Cashier',
    meta: {
      index: 1
    },
    component: () => import('@/views/cashier/Index.vue')
  },
  {
    path: '/golden/cashier',
    name: 'GoldenCashier',
    meta: {
      index: 1
    },
    component: () => import('@/views/cashier/goldenIndex.vue')
  },
  {
    path: '/pay-result',
    name: 'PayResult',
    meta: {
      index: 2
    },
    component: () => import('@/views/cashier/PayResult.vue')
  },
]
export default cashierRoutes