const orderRoutes = [
  {
    path: '/system-setting',
    name: 'SystemSetting',
    meta: {
      index: 1
    },
    component: () => import('@/views/my/Setting.vue')
  },
  {
    path: '/my/app',
    name: 'MyApp',
    meta: {
      index: 2
    },
    component: () => import('@/views/my/App.vue')
  },
  {
    path: '/my/account',
    name: 'MyAccount',
    meta: {
      index: 2
    },
    component: () => import('@/views/my/account/Index.vue')
  },
  {
    path: '/my/account/cancel',
    name: 'MyAccountCancel',
    meta: {
      index: 3
    },
    component: () => import('@/views/my/account/Cancel.vue')
  },
  {
    path: '/my/privacy/center',
    name: 'MyPrivacyCenter',
    meta: {
      index: 2
    },
    component: () => import('@/views/my/privacyCenter/Index.vue')
  },
  {
    path: '/my/privacy/policy',
    name: 'MyPrivacyPolicy',
    meta: {
      index: 3
    },
    component: () => import('@/views/my/privacyCenter/Policy.vue')
  },
  {
    path: '/my/privacy/register',
    name: 'MyPrivacyRegister',
    meta: {
      index: 3
    },
    component: () => import('@/views/my/privacyCenter/register.vue')
  },
  {
    path: '/my/privacy/third-party',
    name: 'MyPrivacyThirdParty',
    meta: {
      index: 3
    },
    component: () => import('@/views/my/privacyCenter/ThirdParty.vue')
  },
  {
    path: '/my/privacy/auth',
    name: 'MyPrivacyAuth',
    meta: {
      index: 3
    },
    component: () => import('@/views/my/privacyCenter/Authorization.vue')
  },
  {
    path: '/recommend-area',
    name: 'RecommendArea',
    meta: {
      index: 15
    },
    component: () => import('@/views/prefecture/Recommend.vue')
  },
  {
    path: '/order-list',
    name: 'OrderList',
    meta: {
      index: 10
    },
    component: () => import('@/views/my/order/List.vue')
  },
  {
    path: '/my/quota',
    name: 'MyQuota',
    meta: {
      index: 40
    },
    component: () => import('@/views/my/quota/Index.vue')
  },
  {
    path: '/my/quota-detail',
    name: 'MyQuotaDetail',
    meta: {
      index: 41
    },
    component: () => import('@/views/my/quota/Detail.vue')
  },
  {
    path: '/my/bankcard',
    name: 'MyBankcard',
    meta: {
      index: 20
    },
    component: () => import('@/views/my/bankCard/Index.vue')
  },
  {
    path: '/my/bankcard/add',
    name: 'MyBankcardAdd',
    meta: {
      index: 21
    },
    component: () => import('@/views/my/bankCard/Add.vue')
  },
  {
    path: '/my/bankcard/addTwo',
    name: 'MyBankcardTwoAdd',
    meta: {
      index: 21
    },
    component: () => import('@/views/my/bankCard/AddTwo.vue')
  },
  {
    path: '/my/gift-bag',
    name: 'GiftBag',
    meta: {
      index: 10
    },
    component: () => import('@/views/goods/installment/GiftBag.vue')
  },
  {
    path: '/my/bill',
    name: 'MyBill',
    meta: {
      index: 60
    },
    component: () => import('@/views/my/bill/Index.vue')
  },
  {
    path: '/my/repayment',
    name: 'MyRepayment',
    meta: {
      index: 60
    },
    component: () => import('@/views/my/repayment/Index.vue')
  },
  {
    path: '/my/repaymentRecord',
    name: 'MyRepaymentRecord',
    meta: {
      index: 60
    },
    component: () => import('@/views/my/repaymentRecord/Index.vue')
  },
  {
    path: '/my/bill/repayment',
    name: 'MyBillRepayment',
    meta: {
      index: 61
    },
    component: () => import('@/views/my/bill/repayment.vue')
  },
  {
    path: '/my/bill/pay',
    name: 'MyBillPay',
    meta: {
      index: 62
    },
    component: () => import('@/views/my/bill/pay.vue')
  },
  {
    path: '/my/bill/pay-result',
    name: 'MyBillPayResult',
    meta: {
      index: 63
    },
    component: () => import('@/views/my/bill/payResult.vue')
  },
  {
    path: '/my/bill/repaymentPlan',
    name: 'MyBillRepaymentPlan',
    meta: {
      index: 64
    },
    component: () => import('@/views/my/bill/repaymentPlan.vue')
  },
  {
    path: '/my/cardpwd',
    name: 'MyCardPwd',
    meta: {
      index: 30
    },
    component: () => import('@/views/my/cardpwd/Index.vue')
  },
  {
    path: '/my/cardpwd/retrieve',
    name: 'MyCardPwdRetrieve',
    meta: {
      index: 31
    },
    component: () => import('@/views/my/cardpwd/retrieve.vue')
  },
  {
    path: '/my/cardpwd/retrieve-log',
    name: 'MyCardPwdRetrieveLog',
    meta: {
      index: 31
    },
    component: () => import('@/views/my/cardpwd/retrieveLog.vue')
  },
  {
    path: '/my/cardpwd/retrieve-result',
    name: 'MyCardPwdRetrieveResult',
    meta: {
      index: 32
    },
    component: () => import('@/views/my/cardpwd/retriveResult.vue')
  },
  {
    path: '/my/JDcard',
    name: 'MyJDcard',
    meta: {
      index: 31
    },
    component: () => import('@/views/my/cardpwd/JDcard.vue')
  },
  {
    path: '/my/GOLDcard',
    name: 'MyGOLDcard',
    meta: {
      index: 31
    },
    component: () => import('@/views/my/cardpwd/GOLDcard.vue')
  },
  {
    path: '/my/integral',
    name: 'MyIntegral',
    meta: {
      index: 2
    },
    component: () => import('@/views/my/integral/Index.vue')
  },
  {
    path: '/my/integral/detail',
    name: 'MyIntegralDetail',
    meta: {
      index: 3
    },
    component: () => import('@/views/my/integral/Detail.vue')
  },
  {
    path: '/my/integral/exchange',
    name: 'MyIntegralExchange',
    // meta: {
    //   index: 33
    // },
    component: () => import('@/views/my/integral/exchange.vue')
  },
  {
    path: '/my/integral/result',
    name: 'MyIntegralResult',
    component: () => import('@/views/my/integral/result.vue')
  },
  {
    path: '/my/otayonii',
    name: 'MyOtayonii',
    meta: {
      index: 50
    },
    component: () => import('@/views/my/otayonii/Index.vue')
  },
  {
    path: '/my/otayonii/withdrawal',
    name: 'MyOtayoniiWithdrawal',
    meta: {
      index: 51
    },
    component: () => import('@/views/my/otayonii/Withdrawal.vue')
  },
  {
    path: '/my/otayonii/recharge',
    name: 'MyOtayoniiRecharge',
    meta: {
      index: 55
    },
    component: () => import('@/views/my/otayonii/recharge.vue')
  },
  {
    path: '/my/otayonii/records',
    name: 'MyOtayoniiRecords',
    meta: {
      index: 56
    },
    component: () => import('@/views/my/otayonii/records.vue')
  },
  {
    path: '/my/otayonii/result',
    name: 'MyOtayoniiResult',
    meta: {
      index: 57
    },
    component: () => import('@/views/my/otayonii/result.vue')
  },
  {
    path: '/my/otayonii/exchange',
    name: 'MyOtayoniiExchange',
    component: () => import('@/views/my/otayonii/exchange.vue')
  },
  {
    path: '/my/otayonii/success',
    name: 'MyOtayoniiSuccess',
    component: () => import('@/views/my/otayonii/success.vue')
  },
  {
    path: '/my/coupon/list',
    name: 'MyCouponList',
    component: () => import('@/views/my/coupon/index.vue')
  },
  // 钱包
  {
    path: '/my/wallet',
    name: 'MyWallet',
    component: () => import('@/views/my/wallet/index.vue')
  },
  {
    path: '/my/wallet/withdraw',
    name: 'MyWalletWithdraw',
    component: () => import('@/views/my/wallet/withdraw.vue')
  },
  // 提现
  {
    path: '/my/withdraw',
    name: 'MyWithdraw',
    component: () => import('@/views/my/withdraw/index.vue')
  },
  {
    path: '/my/withdraw/wechat',
    name: 'MyWithdrawWechat',
    component: () => import('@/views/my/withdraw/bind/bindWechat.vue')
  },
  {
    path: '/my/withdraw/alipay',
    name: 'MyWithdrawAlipay',
    component: () => import('@/views/my/withdraw/bind/bindAlipay.vue')
  },
  {
    path: '/my/withdraw/bank',
    name: 'MyWithdrawBank',
    component: () => import('@/views/my/withdraw/bind/bindBank.vue')
  },
  {
    path: '/my/withdraw/success',
    name: 'MyWithdrawSuccess',
    component: () => import('@/views/my/withdraw/success.vue')
  }
]
export default orderRoutes
