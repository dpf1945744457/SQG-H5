const borrowMoneyRoutes = [
  {
    path: '/cash-loan',
    name: 'cashLoan',
    meta: {
      index: 50
    },
    component: () => import('@/views/cashLoan/Index.vue')
  },
  {
    path: '/cash-loan2',
    name: 'cashLoan2',
    meta: {
      index: 50
    },
    component: () => import('@/views/cashLoan2/Index.vue')
  },
  {
    path: '/cash-loan-order',
    name: 'cashLoanOrder',
    meta: {
      index: 51
    },
    component: () => import('@/views/cashLoan/order/Index.vue')
  },

  {
    path: '/cash-loan-detail',
    name: 'cashLoanDetail',
    meta: {
      index: 51,
      keepAlive: 1,
      keepRemove: 'cashLoan'
    },
    component: () => import('@/views/cashLoan/Detail.vue')
  },
  {
    path: '/cash-loan-detail2',
    name: 'cashLoanDetail2',
    meta: {
      index: 51,
      keepAlive: 1,
      keepRemove: 'cashLoan2'
    },
    component: () => import('@/views/cashLoan2/Detail.vue')
  },
  {
    path: '/cash-loan-finish',
    name: 'cashLoanFinish',
    meta: {
      index: 52
    },
    component: () => import('@/views/cashLoan/Finish.vue')
  },
  {
    path: '/cash-loan-product-list',
    name: 'cashLoanProductList',
    meta: {
      index: 11
    },
    component: () => import('@/views/cashLoan2/ProductList.vue')
  },
  {
    path: '/cashLoan2/applyRecord',
    name: 'cashLoanApplyRecord',
    meta: {
      index: 11
    },
    component: () => import('@/views/cashLoan2/applyRecord.vue')
  }
]
export default borrowMoneyRoutes