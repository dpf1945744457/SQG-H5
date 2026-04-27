// 优惠券专区
const shoppingCreditRoutes = [
    {
      path: '/shoppingCredit',
      name: 'shoppingCredit',
      component: () => import('@/views/shoppingCredit/index.vue')
    },
    {
      path: '/shoppingCredit/list',
      name: 'shoppingCreditList',
      component: () => import('@/views/shoppingCredit/list/index.vue')
    },

  ]
  export default shoppingCreditRoutes