import { createWebHistory, createRouter } from 'vue-router'
import orderRouter from './constant/orderRouter'
import myRouter from './constant/myRouter'
import myCartRouter from './constant/myCartRouter'
import pointsRouter from './constant/pointsRouter'
import goodsRouter from './constant/goodsRouter'
import activityRouter from './constant/activityRouter'
import cashierRoutes from './constant/cashier'
import borrowMoney from './constant/borrowMoneyRouter'
import phoneRoutes from './constant/phoneRouter'
import iframeRouter from './constant/iframeRouter'
import cashLoan from './constant/cashLoanRouter'
import h5Router from './constant/h5Router'
import quotaRouter from './constant/quota'
import blockRouter from './constant/blockRouter' //专区
import prescribedAmount from './constant/prescribedAmount'
import downloadRouter from './constant/downloadRouter'  // 下载页
import complaintRouter from './constant/complaintRouter'  //投诉与反馈
import shoppingCreditRouter from './constant/shoppingCreditRouter'  //购物金专区
import turntableRouter from './constant/turntable' // 大转盘
import { menusStore } from '@/stores'

// 公共路由
export const basicRoutes = [
  {
    path: "/",
    name: "Home",
    meta: {
      index: 0,
      keepAlive: 1,
    },
    component: () => import("@/views/home/index.vue"),
  },
  {
    path: "/installment",
    name: "Installment",
    meta: {
      index: 0,
      keepAlive: 1,
    },
    component: () => import("@/views/goods/installment/GiftBag.vue"),
  },
  {
    path: "/base-search",
    name: "BaseSearch",
    meta: {
      index: 1,
    },
    component: () => import("@/views/base/Search.vue"),
  },
  {
    path: "/my",
    name: "My",
    meta: {
      index: 0,
    },
    component: () => import("@/views/my/Index.vue"),
  },
  {
    path: "/limit",
    name: "Limit",
    component: () => import("@/views/limit/index.vue"),
  },
  {
    path: "/points",
    name: "Points",
    component: () => import("@/views/points/index.vue"),
  },
  {
    path: "/limit/detail",
    name: "LimitDetail",
    component: () => import("@/views/limit/detail.vue"),
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/Login.vue"),
  },
  {
    path: "/register",
    name: "Register",
    meta: {
      index: 1,
    },
    component: () => import("@/views/Register.vue"),
  },
  {
    path: "/credit-facilities",
    name: "CreditFacilities",
    meta: {
      index: 20,
    },
    component: () => import("@/views/creditFacilities/Index.vue"),
  },
  {
    path: "/cust-info-result",
    name: "CustInfoResult",
    meta: {
      index: 30,
    },
    component: () => import("@/views/custInfo/Result.vue"),
  },
  {
    path: "/cust-info",
    name: "CustInfo",
    meta: {
      index: 31,
    },
    component: () => import("@/views/custInfo/Index.vue"),
  },
  {
    path: "/cust-info-result-two",
    name: "CustInfoResultTwo",
    meta: {
      index: 31,
    },
    component: () => import("@/views/custInfo/ResultTwo.vue"),
  },
  {
    path: "/active-loading",
    name: "ActiveLoading",
    meta: {
      index: 32,
    },
    component: () => import("@/views/active/Loading.vue"),
  },
  {
    path: "/active-finish",
    name: "ActiveFinish",
    meta: {
      index: 33,
    },
    component: () => import("@/views/active/Finish.vue"),
  },
  {
    path: "/product/index",
    name: "ProductIndex",
    meta: {
      index: 20,
    },
    component: () => import("@/views/product/Index.vue"),
  },
  {
    path: "/product/recommend",
    name: "ProductRecommend",
    meta: {
      index: 0,
    },
    component: () => import("@/views/prefecture/Recommend.vue"),
  },
  {
    path: "/product/detail",
    name: "ProductDetail",
    meta: {
      index: 20,
    },
    component: () => import("@/views/product/Detail.vue"),
  },
  {
    path: "/product/whole-detail",
    name: "ProductWholeDetail",
    meta: {
      index: 20,
    },
    component: () => import("@/views/product/wholeDetail.vue"),
  },
  {
    path: "/product/whole-result",
    name: "ProductWholeResult",
    meta: {
      index: 21,
    },
    component: () => import("@/views/product/wholeResult.vue"),
  },
  {
    path: "/message-notify",
    name: "messageNotify",
    meta: {
      index: 10,
    },
    component: () => import("@/views/messageNofity/Index.vue"),
  },
  {
    path: "/member",
    name: "Member",
    meta: {
      index: 10,
    },
    component: () => import("@/views/member/Index.vue"),
  },
  // {
  //   path: '/newMember',
  //   name: 'newMember',
  //   meta: {
  //     index: 10
  //   },
  //   component: () => import('@/views/member/newIndex.vue')
  // },
  {
    path: "/member/equity-buy",
    name: "MemberEquityBuy",
    meta: {
      index: 15,
    },
    component: () => import("@/views/member/EquityBuy.vue"),
  },
  {
    path: "/member/equity-list",
    name: "MemberEquityList",
    meta: {
      index: 15,
    },
    component: () => import("@/views/member/EquityList.vue"),
  },
  {
    path: "/member/buy",
    name: "MemberBuy",
    meta: {
      index: 15,
    },
    component: () => import("@/views/member/Buy.vue"),
  },
  {
    path: "/member/support-farmers",
    name: "SupportFarmers",
    meta: {
      index: 15,
    },
    component: () => import("@/views/member/components/supportFarmers.vue"),
  },
  {
    path: "/member/rights",
    name: "MemberRights",
    meta: {
      index: 15,
    },
    component: () => import("@/views/member/Rights.vue"),
  },
  {
    path: "/member/equity-order",
    name: "MemberQuityOrder",
    meta: {
      index: 70,
    },
    component: () => import("@/views/member/EquityOrder.vue"),
  },
  {
    path: "/member/order-return",
    name: "MemberOrderReturn",
    meta: {
      index: 30,
    },
    component: () => import("@/views/member/OrderReturn.vue"),
  },
  {
    path: "/partner/success",
    name: "PartnerSuccess",
    component: () => import("@/views/partner/success.vue"),
  },
  {
    path: "/partner/fail",
    name: "PartnerFail",
    component: () => import("@/views/partner/fail.vue"),
  },
  {
    path: "/contract/zdgz",
    name: "ContractZdgz",
    component: () => import("@/views/contract/zdgzservices.vue"),
  },
  {
    path: "/contract/person",
    name: "ContractPerson",
    component: () => import("@/views/contract/person.vue"),
  },
  {
    path: "/middle/index",
    name: "middleIndex",
    component: () => import("@/views/middle/index.vue"),
  },
  {
    // 第三方回收中间页面
    path: "/middle/recycle",
    name: "MiddleRecycle",
    component: () => import("@/views/middle/recycle.vue"),
  },
  {
    path: "/bonus/index",
    name: "bonusIndex",
    component: () => import("@/views/bonus/index.vue"),
  },
  {
    // 会员支付成功页面
    path: "/paySuccess",
    name: "paySuccess",
    component: () => import("@/views/paySuccess/index.vue"),
  },
  {
    // 协议页面
    path: "/agreement/:key",
    name: "agreement",
    component: () => import("@/views/agreement"),
  },
  {
    path: "/A_page",
    name: "APage",
    component: () => import("@/views/demo/APage.vue"),
    meta: {
      title: "法大大测试",
    },
  },
  {
    path: "/image_color_test",
    name: "ImageColorTest",
    component: () => import("@/views/demo/ImageColorTest.vue"),
    meta: {
      title: "图片变色测试",
    },
  },
  {
    path: "/B_page",
    name: "BPage",
    component: () => import("@/views/demo/BPage.vue"),
    meta: {
      title: "认证结果",
    },
  },
  {
    path: "/sam",
    name: "sam",
    component: () => import("@/views/sam/index.vue"),
    meta: {
      title: "山姆专区",
    },
  },
];
const constantRoutes = basicRoutes.concat(
  orderRouter,
  myRouter,
  myCartRouter,
  pointsRouter,
  goodsRouter,
  activityRouter,
  cashierRoutes,
  borrowMoney,
  phoneRoutes,
  iframeRouter,
  cashLoan,
  h5Router,
  quotaRouter,
  blockRouter,
  prescribedAmount,
  downloadRouter,
  complaintRouter,
  shoppingCreditRouter,
  turntableRouter
)
const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

// router.afterEach((to, from)=>{
//   const menus = menusStore();
//   menus.GET_TABBBR_LIST_API();
// })

export default router;
