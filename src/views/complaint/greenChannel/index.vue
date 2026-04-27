<template>
  <div class="green-channel-page">
    <NavigationBar pageName="投诉绿色通道" is-back></NavigationBar>

    <div class="right-list">
        <div class="right-item" v-for="item in greenChannelRightArr" :key="item.id" >
            <img class="right-item-icon" :src="item.icon" alt="">
            <div class="right-item-title">{{ item.title }}</div>
            <div class="right-item-desc">{{ item.desc }}</div>
            <div class="right-item-btn-box" @click="handleRightItemClick(item.id)">
                <div class="right-item-btn-text">{{ item.btnText }}</div>
                <div class="right-item-btn-time">{{ item.btnTime }}</div>
            </div>
        </div>
    </div>
  </div>
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import greenChannelRight1 from '@/assets/images/complaint/greenChannel/greenChannelRight1.png'
import greenChannelRight2 from '@/assets/images/complaint/greenChannel/greenChannelRight2.png'
import { useRouter } from 'vue-router'


const { proxy } = getCurrentInstance()
const router = useRouter()


const greenChannelRightArr = ref([
    {
        id: 1,
        title: '在线客服',
        desc: '直接点击即可进入聊天界面',
        icon: greenChannelRight1,
        btnText: '立即咨询',
        btnTime: '(周一到周日9:00-21.30)'
    },
    {
        id: 2,
        title: '投诉服务热线',
        desc: '点击电话即可复制拨打',
        icon: greenChannelRight2,
        btnText: proxy.$global.SERVICES_PHONE,
        btnTime: '(周一到周日9:00-21.30)'
    }
])
const handleRightItemClick = (id) => {
    if (id === 1) {  // 在线客服
        router.push({
            path: '/iframe-view/chatlink',
            query: { groupid: proxy.$global.SERVICES_GROUPID, from: 'my' }
        })
    } else if (id === 2) {  // 投诉服务热线
        proxy.$sendMessageToApp('makePhoneCall', {
            phoneNumber: proxy.$global.SERVICES_PHONE,
        })
    }
}
</script>


<style scoped lang="scss">
.green-channel-page {
    .right-list {
        padding: 0 15px;
        .right-item {
            background: #fff;
            border-radius: 12px;
            margin-top: 12px;
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            box-sizing: border-box;
            padding: 15px;
            gap: 10px;
            .right-item-icon {
                width: 28px;
                height: 28px;
                object-fit: contain;
            }
            .right-item-title {
                font-size: 14px;
                color: #333333;
                font-weight: 700;
            }
            .right-item-desc {
                font-size: 12px;
                color: #666666;
                font-weight: 400;
            }
            .right-item-btn-box {
                width: 100%;
                padding: 8px 0;
                border-radius: 40px;
                border: 1px solid rgba(51, 51, 51, 0.1);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 8px;
                .right-item-btn-text {
                    font-size: 14px;
                    color: #333333;
                    font-weight: 700;
                }
                .right-item-btn-time {
                    font-size: 12px;
                    color: #666666;
                    font-weight: 400;
                }
            }
        }
    }
}
</style>