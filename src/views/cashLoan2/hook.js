import { reqGetProductStatus } from '@/api/product'
// 这个状态是详情页用的 申请列表的状态是tabbarList 两个不一样
export const statusDict = {
  WAIT: '可审请',
  APPLY: '申请中',
  SUCC: '申请成功',
  FAIL: '申请失败',
  SIGN_PRE: '待签约',
  LOAN: '待放款',
  LOAN_FAIL: '放款失败',
  LOAN_SUCC: '放款成功'
}
const reqTabbarListApi = () => {
  return new Promise(async resolve => {
    let { data } = await reqGetProductStatus()
    // data.unshift({ label: "全部", value: "", total: 0 });
    data.forEach(item => {
      item.params = {
        // 新接口没分页
        // pageNum: 0,
        // pageSize: 20,
        status: item.value
      }
      item.item = false
      item.finished = false
      item.list = []
    })
    resolve(data)
  })
}
export const useAsyncApplyList = () => {
  const tabbarList = ref()
  const list = ref()

  const loading = ref(true)
  const init = async () => {
    tabbarList.value = await reqTabbarListApi()
    loading.value = false
  }
  return {
    init,
    loading,
    tabbarList
  }
}
