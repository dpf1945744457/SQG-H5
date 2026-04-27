<template>
  <div class="main" style="font-size: 14px; line-height: 1.2" v-html="content"></div>
</template>

<script setup>
import { getAgreenment } from '@/api/base'
const content = ref('')
const route = useRoute()
let loanInfo = route.query.loanInfo ? JSON.parse(route.query.loanInfo) : {}
let args = {
  keys: route.params.key,
  subProductId: route.query.subProductId
}
loanInfo.loanAmount ? (args.loanAmount = loanInfo.loanAmount) : false
loanInfo.yearRate ? (args.yearRate = loanInfo.yearRate) : false
loanInfo.loanMethod ? (args.productId = loanInfo.loanMethod) : false
loanInfo.bankCardId ? (args.bankCardId = loanInfo.bankCardId) : false
route.query.cardType ? (args.cardType = route.query.cardType) : false
const fetchAgreement = () => {
  getAgreenment(args).then(res => {
    // console.log(222, JSON.stringify(res.data, null, 2));
    content.value = res.data[0].protocolContent.replace(/\\"/g, '"')
  })
}
fetchAgreement()
onMounted(() => {
  // 二次显示时刷新iframe内容
  window.addEventListener('message', event => {
    if (event.data === 'refreshAgreement') {
      fetchAgreement()
    }
  })
})
defineExpose({ fetchAgreement })
</script>

<style scoped lang="scss">
.main {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 10px;
  height: 100%;
  box-sizing: border-box;
  padding-bottom: 100px;
  background-color: #ffffff;
}
</style>
