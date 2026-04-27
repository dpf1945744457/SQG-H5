import { defineStore } from 'pinia'
import { GET_TABBAR_LIST } from "@/api/home";

export const menusStore = defineStore('menus',{
    state:()=>({
        tabbarList:JSON.parse(localStorage.getItem('tabbarList'))||[],
        activeIndexLocal:localStorage.getItem('activeIndexLocal')||0,
    }),
    actions:{
        SET_TABBAR(tabbar){
            this.tabbarList = tabbar;
            localStorage.setItem('tabbarList',JSON.stringify(tabbar));
        },
        SET_ACTIVE(activeIndex){
            this.activeIndexLocal = activeIndex;
            localStorage.setItem('activeIndexLocal',activeIndex*1);
        },
        GET_TABBBR_LIST_API(){
            GET_TABBAR_LIST({ appNative : "N" }).then((res)=>{
                let list = res?.data || [];
                list.map((item,index)=>{
                    const parsedUrl = new URL(item.url);
                    let pathname = parsedUrl.pathname;
                    item.routerUrl = pathname;
                })
                this.SET_TABBAR(list);
            })
        }
    },
    getters:{
        
    }
})