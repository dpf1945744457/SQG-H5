const auditRouter = [
    // 审核结果
    {
      path: '/quota/index',
      name: 'QuotaIndex',
      component: () => import('@/views/quota/index.vue')
    },
    {
      path: '/quota/up',
      name: 'QuotaUp',
      component: () => import('@/views/quota/fail.vue')
    },
    {
      path: '/quota/success',
      name: 'QuotaSuccess',
      component: () => import('@/views/quota/success.vue')
    },
  ]
  
  export default auditRouter