const goodsRoutes = [
  {
    path: '/goods-list',
    name: 'GoodsList',
    meta: {
      index: 3
    },
    component: () => import('@/views/goods/goodsList/Index.vue')
  },
  {
    path: '/goods/classify',
    name: 'GoodsClassify',
    component: () => import('@/views/goods/classify/Index.vue')
  },
  {
    path: '/goods-list/goodsByCategoryId',
    name: 'GoodsByCategoryId',
    component: () => import('@/views/goods/goodsList/GoodsByCategoryId.vue')
  },
  {
    path: '/activity/goodsListByRegionType',
    name: 'GoodsListByRegionType',
    component: () => import('@/views/goods/activity/goodsListByRegionType.vue')
  }
]
export default goodsRoutes
