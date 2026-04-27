const iframeRoutes = [
  {
    path: '/iframe-view/chatlink',
    name: 'IframeViewChatlink',
    meta: {
      index: 50
    },
    component: () => import('@/views/iframeView/Chatlink.vue')
  },
]
export default iframeRoutes