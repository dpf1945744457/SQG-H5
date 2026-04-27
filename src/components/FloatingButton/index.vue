<template>
    <div>
        <div class="btn flex flex-col items-center" @click="$toServe">
            <img src="@/assets/images/cus.png"/>
            <div class="link">联系客服</div>
        </div>
    </div>
</template>

<script setup></script>

<style lang="scss" scoped>
.btn {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 999;
    img{
        width: 45px;
    }
}
.link {
    width: 51px;
    height: 15px;
    background: linear-gradient(180deg, #0070ff 0%, #94b8ff 100%);
    border-radius: 5px 5px 5px 5px;
    font-family: Source Han Sans, Source Han Sans;
    font-weight: 400;
    font-size: 10px;
    color: #ffffff;
    line-height: 14px;
    text-align: center;
    position: relative;
    top: -2px;
    z-index:-1;
}
</style>
