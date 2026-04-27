<template>
    <van-popup v-model:show="showPopup" position="bottom" safe-area-inset-bottom :style="{ height: '95vh' }">
        <div class="supplementary-page">
            <div class="top-bar">
                <div class="back" @click="onClose">‹</div>
                <div class="title">补充信息</div>
            </div>

            <div class="content">
                <section class="card amount-card">
                    <div class="label">借款金额</div>
                    <div class="amount-row">
                        <div class="step-btn" @click="decreaseAmount">-</div>
                        <div class="amount-value">{{ form.loanAmount }}</div>
                        <div class="step-btn" @click="increaseAmount">+</div>
                    </div>
                    <div class="chip-row">
                        <div v-for="item in amountOptions" :key="item" class="chip"
                            :class="{ active: form.loanAmount === item }" @click="form.loanAmount = item">
                            {{ formatMoney(item) }}
                        </div>
                    </div>

                    <div class="label mt">借款期限</div>
                    <div class="chip-row">
                        <div v-for="item in termOptions" :key="item" class="chip"
                            :class="{ active: form.loanTime === item }" @click="form.loanTime = item">
                            {{ item }}个月
                        </div>
                    </div>
                </section>

                <section class="card" v-for="section in sections" :key="section.key">
                    <div class="label">{{ section.title }}</div>
                    <div class="chip-row multi">
                        <div v-for="(option, idx) in section.options" :key="option" class="chip"
                            :class="{ active: form[section.key] === section.values[idx] }" @click="form[section.key] = section.values[idx]">
                            {{ option }}
                        </div>
                    </div>
                </section>

                <div class="submit-wrap">
                    <div class="submit-btn" @click="onSubmit">领取额度</div>
                    <div class="desc">
                        本平台不会以任何名义向您收取费用，更不会要求您进行转账、提供银行 密码、缴纳保证金等。也不会使用海外客服，请勿接听来自“中国香 港”、“缅甸”、“美国”等海外电话，谨防伪冒诈骗行为。
                    </div>
                </div>
            </div>
        </div>
    </van-popup>
</template>

<script setup>
import { reactive, computed } from 'vue'

const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['update:modelValue', 'submitForm'])

const showPopup = computed({
    get: () => props.modelValue,
    set: val => emit('update:modelValue', val)
})

const amountOptions = [50000, 100000, 200000]
const termOptions = [3, 6, 12, 24]

const sections = [
    {
        key: 'job',
        title: '职业',
        options: ['上班族', '私营企业', '事业单位', '个体户', '农、林、牧、渔、水利生成人员', '自由职业者'],
        values: [0, 1, 2, 3, 4, 5]
    },
    {
        key: 'zhima',
        title: '芝麻分',
        options: ['600-650分', '650-700分', '700分以上'],
        values: [1, 2, 3]
    },
    {
        key: 'publicFund',
        title: '公积金',
        options: ['未缴纳', '未满6个月', '6个月以上'],
        values: [0, 1, 2]
    },
    {
        key: 'socialInsureBill',
        title: '社保',
        options: ['未缴纳', '未满6个月', '6个月以上'],
        values: [0, 1, 2]
    },
    {
        key: 'house',
        title: '名下房产',
        options: ['无房产', '有房，可抵押', '有房，不抵押'],
        values: [0, 1, 2]
    },
    {
        key: 'car',
        title: '名下车产',
        options: ['无车产','有车，可抵押' ,'有车，不抵押'],
        values: [0, 1, 2]
    },
    {
        key: 'monthIncome',
        title: '月收入',
        options: ['3000及以下', '3000-6000', '6000-9000', '9000-12000', '12000-15000', '15000以上'],
        values: [0, 1, 2, 3, 4, 5]
    },
    {
        key: 'insureBill',
        title: '保单',
        options: ['未购保险', '缴纳未满1年', '缴纳1年以上'],
        values: [0, 1, 2]
    }
]

const form = reactive({
    loanAmount: 200000,
    loanTime: 12,
    job: 0,
    zhima: 1,
    publicFund: 1,
    socialInsureBill: 1,
    house: 1,
    car: 1,
    monthIncome: 1,
    insureBill: 0
})

const onClose = () => {
    emit('update:modelValue', false)
}

const decreaseAmount = () => {
    const currentIndex = amountOptions.indexOf(form.loanAmount)
    if (currentIndex > 0) {
        form.loanAmount = amountOptions[currentIndex - 1]
    }
}

const increaseAmount = () => {
    const currentIndex = amountOptions.indexOf(form.loanAmount)
    if (currentIndex < amountOptions.length - 1) {
        form.loanAmount = amountOptions[currentIndex + 1]
    }
}

const formatMoney = num => {
    return num.toLocaleString('en-US')
}

const onSubmit = () => {
    emit('submitForm', form)
    emit('update:modelValue', false)
}
</script>

<style lang="scss" scoped>
.supplementary-page {
    height: 100%;
    background: #efefef;
    display: flex;
    flex-direction: column;
}

.top-bar {
    height: 46px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    background: #f6f6f6;

    .back {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 26px;
        color: #666;
        line-height: 1;
        cursor: pointer;
    }

    .title {
        font-size: 18px;
        font-weight: 600;
        color: #333;
    }
}

.content {
    flex: 1;
    overflow-y: auto;
    padding: 8px 10px 16px;
}

.card {
    background: #f5f5f5;
    border-radius: 10px;
    padding: 12px;
    margin-bottom: 8px;
}

.label {
    font-size: 14px;
    color: #333;
    margin-bottom: 10px;
    font-weight: 500;

    &.mt {
        margin-top: 8px;
    }
}

.amount-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fff;
    border-radius: 8px;
    padding: 8px 12px;
    margin-bottom: 10px;

    .step-btn {
        width: 26px;
        height: 26px;
        border: 1px dashed #d9d9d9;
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ff5b1a;
        font-size: 18px;
        font-weight: 600;
    }

    .amount-value {
        font-size: 38px;
        line-height: 1;
        color: #333;
        font-weight: 600;
    }
}

.chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;

    &.multi .chip {
        /*  max-width: 46%; */
    }
}

.chip {
    min-width: 62px;
    height: 30px;
    border-radius: 16px;
    background: #ebebeb;
    color: #333333;
    font-size: 12px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 12px;
    box-sizing: border-box;
    white-space: nowrap;

    &.active {
        background: #ff3d12;
        color: #fff;
    }
}

.submit-wrap {
    margin-top: 12px;
    padding: 0 2px 12px;

    .submit-btn {
        height: 46px;
        border-radius: 24px;
        background: linear-gradient(90deg, #FE4D05 0%, #FF6E1F 100%);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        font-weight: 600;
    }

    .desc {
        margin-top: 12px;
        color: #b0b0b0;
        font-size: 10px;
        line-height: 1.5;
    }
}

:deep(.van-popup--bottom) {
    overflow: hidden;
}
</style>
