// 投诉与反馈
const complaintRoutes = [
  {
    path: '/complaint',
    name: 'complaint',
    component: () => import('@/views/complaint/index.vue')
  },
  {
    path: '/complaint/green-channel',
    name: 'complaintGreenChannel',
    component: () => import('@/views/complaint/greenChannel/index.vue')
  },
  {
    path: '/complaint/feedback',
    name: 'complaintFeedback',
    component: () => import('@/views/complaint/feedback/index.vue')
  }
]
export default complaintRoutes