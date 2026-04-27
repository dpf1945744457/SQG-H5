const h5Routes = [
  // 外部回收
  {
    path: '/h5/retrieve',
    name: 'H5Retrieve',
    meta: {
      index: 60,
    },
    component: () => import('@/views/h5/retrieve/Index.vue')
  },
  // 外部回收
  {
    path: '/h5/bank',
    name: 'H5Bank',
    meta: {
      index: 80
    },
    component: () => import('@/views/h5/bank/Add.vue')
  },
  // 法大大认证回调
  {
    path: '/auth/callback',
    name: 'AuthCallback',
    component: () => import('@/views/auth/Callback.vue'),
    meta: {
      title: '认证回调',
      keepAlive: false,
      noAuth: true // 不需要登录验证
    }
  }
]

export default h5Routes