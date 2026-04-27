<template>
  <div class="points-rules-page">
    <!-- 导航栏 -->
    <navigation-bar
      pageName="积分规则"
      :is-show-back="true"
      :isBack="false"
      :onLeftClickFn="handleGoBack"
      :isLine="false"
    >
    </navigation-bar>


    <div class="content bg-[#f8f8f8]">
        <div class="rules-list p-[10px] overflow-y-auto">
            <div class="rules-item text-[15px] mb-[10px] leading-[20px]" 
            v-for="(item, index) in rulesList" 
            :key="item.title"
            >
                <div class="rules-item-title font-bold">{{ index + 1 }}.{{ item.title }}</div>
                <div class="rules-item-content text-[12px] text-[#666] opacity-60">{{ item.content }}</div>
            </div>
        </div>
    </div>
  </div>
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'


const router = useRouter()
const route = useRoute()
const { proxy } = getCurrentInstance()


// 返回------------------------------
const handleGoBack = ()=> {
  if(from.value === 'detail') {
    router.go(-1)
    return 
  }
  window.__skipNextJumpPage = true
  proxy.$sendMessageToApp('jumpPage', { 
    jumpUrl: '/points/center',
    query: { twoPageBack: true }
  })

  router.go(-1)
}


const rulesList = ref([
    {
        title: '什么是积分',
        content: '积分是闪趣购用户在闪趣购app使用过程中通过签到、做任务、参与积分活动等获得的积分奖励，积分可用于在积分商城兑换积分商品。积分换算原则为1元=1000积分。'
    },
    {
        title: '如何获得积分',
        content: '通过购物、参与签到、完成任务、抽奖、积分小游戏及充值兑换积分等活动，可以获取积分奖励，其中会员比普通用户可多获取更多的奖励，积分获取细则请以具体的活动细则为准。'
    },
    {
        title: '如何查看我的积分',
        content: '积分中心首页可以查看当前有效可用积分，点击[可用积分]可查看积分明细，包括获取与消耗的时间、渠道、数额等。'
    },
    {
        title: '积分的过期',
        content: '积分的有效期为180天，即将过期的积分会在积分页面进行通知，已过期的积分会进行清零处理，请尽快使用快过期积分。'
    },
    {
        title: '积分的提现',
        content: '积分先兑换可现金卷，现金卷在积分商城中可提现成现金，为保障账户及资金安全，单用户提现金额设有上限，会员用户的上限比非会员用户高。县体以闪趣购官方解释为准，因配置会动态调整。'
    },
    {
        title: '积分活动声明',
        content: '若用户通过不正当手段(包括但不限于侵犯他人权益、作弊、扰乱系统、网络攻击、批量/机器注册账户、机器模拟客户端等)获取活动利益，闪趣购有权收回违规行为获得的积分并要求赔偿相关损失。'
    }
])



const from = ref('')
onMounted(()=>{
    const fromValue = route.query.from
    if(from) {
        from.value = fromValue
    }
})

</script>


<style scoped lang="scss">
.points-rules-page {
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
}
</style>