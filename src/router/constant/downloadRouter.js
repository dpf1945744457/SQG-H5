// 下载页
const downloadRoutes = [
    {
      path: "/download/SMSChannel",
      name: "downloadSMSChannel",
      meta: {
        index: 50,
        isOfficial: true, // 渠道版本
      },
      component: () => import("@/views/download/SMSChannel.vue"),
    },
    {
        path: "/download/EcommerceChannels",
        name: "downloadEcommerceChannels",
        meta: {
          index: 50,
          isOfficial: false, // 非渠道版本
        },
        component: () => import("@/views/download/EcommerceChannels.vue"),
    },
    {
      path: "/download/Pass",
      name: "downloadPass",
      meta: {
        index: 50,
        isOfficial: true, // 渠道版本
      },
      component: () => import("@/views/download/Pass.vue"),
    },
    {
      path: "/download/bindBankcard",
      name: "bindBankcard",
      meta: {
      },
      component: () => import("@/views/download/bindBankcard/index.vue"),
    },
    {
      path: "/download/matchVerify",
      name: "matchVerify",
      meta: {
        isOfficial: true, // 渠道版本
      },
      component: () => import("@/views/download/matchVerify/index.vue"),
    },
    {
      path: "/download/matchSuccessful",
      name: "matchSuccessful",
      meta: {
        isOfficial: true, // 渠道版本
      },
      component: () => import("@/views/download/matchSuccessful/index.vue"),
    },
    {
      path: "/download/auth1",
      name: "matchBeforeAuth1",
      meta: {
      },
      component: () => import("@/views/download/authen/auth1.vue"),
    },
    {
      path: "/download/auth2",
      name: "matchBeforeAuth2",
      meta: {
      },
      component: () => import("@/views/download/authen/auth2.vue"),
    },
  ]
  export default downloadRoutes