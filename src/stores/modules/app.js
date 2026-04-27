import { defineStore } from 'pinia'

export const appStore = defineStore('app',{
    state:()=>({
        theme: 'redTheme',
        memberPopup: false,
        appVersion: ''
    }),
    actions:{
        THEME_CHANGE(theme) {
            this.theme = theme
        },
        MEMBER_POPUP:function (show) {
            this.memberPopup = show
        },
        SET_APP_VERSION:function (version) {
            this.appVersion = version
        },
        themeChange:function (theme){
            this.THEME_CHANGE(theme);
        }
    },
    getters:{

    }
})