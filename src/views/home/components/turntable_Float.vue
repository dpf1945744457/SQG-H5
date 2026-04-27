<template>
    <div v-show="show" class="turntable-float-container ">
        <img :src="floatImg" alt="" @click="router.push('turntable')" class="float-img" />
        <img :src="closeImg" alt="" class="close-btn" @click.stop="handleClose" />
    </div>
</template>


<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import floatImg from '@/assets/images/home/new_home/turntable.png'
import closeImg from '@/assets/images/home/new_home/no_float.png'

const router = useRouter();
const handleClose = () => { 
    show.value = false
}
const show = ref(true)
</script>


<style scoped lang="scss">
.turntable-float-container {
    position: fixed;
    right: 10px;
    top: 70%;
    transform: translateY(-50%);
    z-index: 999;
    cursor: pointer;

    .float-img {
        display: block;
        width: 75px;
        height: 65px;
    }

    .close-btn {
        position: absolute;
        top: -10px;
        right: 0;
        width: 15px; // 根据实际关闭按钮大小调整
        height: 15px;
        cursor: pointer;
        z-index: 1000;
        // 可以添加一些偏移，让关闭按钮更明显
        // transform: translate(0, -80%);
    }
}
</style>