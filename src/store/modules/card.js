import { defineStore } from "pinia";

export const useCardStore = defineStore('card',()=>{
    const defaultCheckCardFlag = ref(false)
    return { defaultCheckCardFlag }
})