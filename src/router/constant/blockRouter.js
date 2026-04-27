export default [
  {
    path: '/block/farmers',
    name: 'blockFarmers',
    component: () => import('@/views/block/farmers/Index.vue')
  },
  {
    path: '/block/giftBag',
    name: 'blockGiftBag',
    component: () => import('@/views/block/giftBag/Index.vue')
  },
  {
    path: '/block/newCard',
    name: 'blockNewCard',
    component: () => import('@/views/block/newCard/Index.vue')
  },
  {
    path: '/block/myNewCard',
    name: 'myNewCard',
    component: () => import('@/views/block/newCard/components/myNewCard.vue')
  },
  {
    path: '/block/freeNew',
    name: 'blockFreeNew',
    component: () => import('@/views/block/freeNew/Index.vue')
  },
  {
    path: '/block/zeroBuy',
    name: 'blockZeroBuy',
    component: () => import('@/views/block/zeroBuy/Index.vue')
  },
  {
    path: '/block/byIds',
    name: 'blockByIds',
    component: () => import('@/views/block/byIds/Index.vue')
  },
  {
    path: '/block/success',
    name: 'success',
    component: () => import('@/views/block/newCard/components/success.vue')
  },
  {
    path: '/block/recommend',
    name: 'recommend',
    component: () => import('@/views/block/recommend/Index.vue')
  },
  {
    path: '/block/hotList',
    name: 'hotList',
    component: () => import('@/views/block/hotList/Index.vue')
  }
]
