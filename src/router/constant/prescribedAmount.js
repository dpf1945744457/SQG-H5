const prescribedAmount = [
  {
    path: '/prescribedAmount',
    name: 'prescribedAmount',
    component: () => import('@/views/prescribedAmount/index.vue')
  },
  {
    path: '/prescribedAmount/activate',
    name: 'activate',
    component: () => import('@/views/prescribedAmount/activate.vue')
  },
  {
    path: '/prescribedAmount/loading',
    name: 'prescribedAmountLoading',
    component: () => import('@/views/prescribedAmount/loading.vue')
  },
  {
    path: '/prescribedAmount/lending-institutions',
    name: 'lendingInstitutions',
    component: () => import('@/views/prescribedAmount/lendingInstitutions.vue')
  }
]

export default prescribedAmount
