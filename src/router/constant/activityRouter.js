const activityRouter = [
  // 活动相关路由
  {
    path: '/super/lucky',
    name: 'superLucky',
    component: () => import('@/views/activity/superLucky.vue')
  },
  {
    path: '/result/success',
    name: 'resultSuccess',
    component: () => import('@/views/activity/components/resultSuccess.vue')
  },
  //屯年货路由
  {
    path: '/themeActivities/yearArea',
    name: 'yearArea',
    component: () => import('@/views/themeActivities/yearArea.vue')
  },
  // 首页节日活动(国庆)
  {
    path: '/themeActivities/promotion',
    name: 'promotion',
    component: () => import('@/views/themeActivities/promotion.vue')
  },
  // 首页节日活动(双十一)
  {
    path: '/themeActivities/carnival',
    name: 'carnival',
    component: () => import('@/views/themeActivities/carnival.vue')
  }
]

export default activityRouter
