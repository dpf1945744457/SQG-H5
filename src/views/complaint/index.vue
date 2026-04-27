<template>
    <!-- 投诉与反馈 -->
    <div class="complaint-page">
        <NavigationBar pageName="投诉与反馈" is-back></NavigationBar>

        <div class="rights-list">
            <div class="rights-item" v-for="item in rightsArr" :key="item.id" @click="handleRightsItemClick(item.id)">
                <div class="flex align-center gap-[5px]">
                    <img class="rights-item-icon" :src="item.icon" alt="">
                    <div class="rights-item-title">{{ item.title }}</div>
                </div>
                <van-icon name="arrow" size="14" color="#333333" class="rights-item-arrow" />
            </div>
        </div>
    </div>
</template>


<script setup>
import NavigationBar from '@/components/NavigationBar'
import complaintRight1 from '@/assets/images/complaint/complaintRight1.png'
import complaintRight2 from '@/assets/images/complaint/complaintRight2.png'
import { ref } from 'vue'
import { useRouter } from 'vue-router'


const router = useRouter()


const rightsArr = ref([
    {
        id: 1,
        title: '投诉绿色通道',
        icon: complaintRight1
    },
    {
        id: 2,
        title: '意见反馈',
        icon: complaintRight2
    }
])
const handleRightsItemClick = (id) => {
    if (id === 1) {
        router.push('/complaint/green-channel')
    } else if (id === 2) {
        router.push('/complaint/feedback')
    }
}
</script>


<style scoped lang="scss">
.complaint-page {
    .rights-list {
        padding: 0 15px;
        .rights-item {
            background: #fff;
            border-radius: 8px;
            margin-top: 12px;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            box-sizing: border-box;
            padding: 10px;
            .rights-item-icon {
                width: 32px;
                height: 32px;
                object-fit: contain;
            }
            .rights-item-title {
                font-size: 16px;
                color: #333;
                font-weight: 500;
            }
            .rights-item-arrow {
                opacity: 0.8;
            }
        }
    }
}
</style>