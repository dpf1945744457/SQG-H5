const myCartRoutes = [
    {
      path: '/mycart',
      name: 'MyCart',
      meta: {
        index: 3
      },
      component: () => import('@/views/myCart/index.vue')
    }
]
export default myCartRoutes