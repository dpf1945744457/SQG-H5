const pointsRoutes = [
    {
      path: '/points/mall',
      name: 'PointsMall',
      meta: {
        index: 3
      },
      component: () => import('@/views/points/index.vue')
    },
    {
      path: '/points/center',
      name: 'PointsCenter',
      meta: {
        index: 3
      },
      component: () => import('@/views/points/center/index.vue')
    },
    {
      path: '/points/detail',
      name: 'PointsDetail',
      meta: {
        index: 3
      },
      component: () => import('@/views/points/detail/index.vue')
    },
    {
      path: '/points/withdraw',
      name: 'PointsWithdraw',
      meta: {
        index: 3
      },
      component: () => import('@/views/points/withdraw/index.vue')
    },
    {
      path: '/points/rules',
      name: 'PointsRules',
      meta: {
        index: 3
      },
      component: () => import('@/views/points/rules/index.vue')
    }
    
  ]
  export default pointsRoutes