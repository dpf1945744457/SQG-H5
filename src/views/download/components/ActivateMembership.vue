<template>
    <van-overlay :show="show">
        <div class="open-success-box">
            <div class="img-box">
                <img class="img" :src="activateMember" alt="">
                <div class="member-info1">
                    <p class="title">{{ APP_TITLE }}积分会员</p>
                    <p class="price">¥{{ MEMBER_CARD_PRICE.YEAR_CARD }}/月</p>
                    <p class="agreement">连续包月,点击"开通"即代表同意</p>
                </div>
                <div class="member-info2">
                    <p class="title">邀您开通{{ APP_TITLE }}积分会员</p>
                    <p class="subtitle">开通立享以下权益</p>
                </div>


                <div class="activate-button" @click="onDownloadHandle">
                    同意开通并下载领取额度
                </div>
                <div class="skip-button" @click="notCurrentlyOpen">
                    暂不开通
                </div>
            </div>
        </div>
    </van-overlay>
</template>


<script setup>
import activateMember from '@/assets/images/download/before/activateMember-bg.png';
import { getUserDownloadIsAuthApi } from '@/api/download'
import { useRouter } from 'vue-router';
import { Toast } from 'vant';
import { useUserStore } from '@/stores'


const { proxy } = getCurrentInstance();
const userStore = useUserStore()
const route = useRoute()
const router = useRouter();
const MEMBER_CARD_PRICE = proxy.$global.MEMBER_CARD_PRICE;
const APP_TITLE = proxy.$global.APP_TITLE;


// 属性----------------------------------
const props = defineProps({
    show: {
        type: Boolean,
        default: false
    },
    token: {
        type: String,
        default: ''
    }
});
const emit = defineEmits(['update:show']);

const onDownloadHandle = async () => {
    emit('update:show', false);
    userStore.SET_TOKEN(props.token)
    try {
        const res = await getUserDownloadIsAuthApi()
        const flowStatus = res.data.flow    // 是否完成授信
        userStore.SET_PRE_OPEN_CARD_INFO(res.data)
        
        switch(flowStatus){
            case proxy.$global.USER_FLOW_IDCARD:
                router.push('/download/auth1');
                break;
            // case proxy.$global.USER_FLOW_INFO:
            //     router.push('/download/auth2');
            //     break;
            default:
                router.push('/download/bindBankcard');
                break;
        }
    }catch(error){
        console.log('身份信息获取失败=>', error);
        Toast('身份信息获取失败...');
    }
}


const notCurrentlyOpen = () => {
    emit('update:show', false);
};
</script>


<style scoped lang="scss">
.open-success-box {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 50% auto;
    box-sizing: border-box;

    .img-box {
        width: 100%;
        height: 426px;
        position: relative;

        .img {
            width: 100%;
            height: 100%;
            object-fit: contain;
        }

        // 顶部会员信息区域 (line 6-10)
        .member-info1 {
            position: absolute;
            top: 52px;
            left: 18%;
            p {
                &.title {
                    font-weight: 600;
                    font-size: 18px;
                    color: white;
                    line-height: 22px;
                }
                &.price {
                    margin-top: 4px;
                    margin-bottom: 4px;
                    font-weight: 600;
                    font-size: 18px;
                    color: white;
                    line-height: 22px;
                }
                &.agreement {
                    font-size: 12px;
                    color: white;
                    line-height: 22px;
                }
            }
        }
        .member-info2 {
            width: 100%;
            position: absolute;
            top: 45%;
            left: 50%;
            transform: translate(-50%, -45%);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 15px;
            .title {
                color: #090608;
                font-size: 20px;
                font-weight: 600;
            }
            .subtitle {
                color: #3B352F;
                font-size: 16px;
                font-weight: 500;
            }
        }

         // 开通按钮 (line 12-15)
        .activate-button {
            position: absolute;
            bottom: 40px;
            left: 12%;
            font-weight: 500;
            font-size: 16px;
            color: white;
            line-height: 22px;
            background-color: #0059FF;
            padding: 12px 52px;
            border-radius: 9999px; // full rounded
        }
        // 暂不开通按钮 (line 16-19)
        .skip-button {
            position: absolute;
            bottom: 10px;
            left: 42%;
            font-weight: 500;
            font-size: 12px;
            color: #999999;
            line-height: 22px;
        }
    }
}
</style>