import { defineStore } from "pinia";

import { login, getInfo } from "@/api/login";
import { version } from "@/api/home";
import { 
  getToken, setToken, removeToken, 
  setUserInfo, removeUserInfo, getUserInfo,
  setLastIsShowQuota, getLastIsShowQuota, removeLastIsShowQuota,
  setPreOpenCardInfo, getPreOpenCardInfo, removePreOpenCardInfo
} from "@/utils/auth";
import { Dialog } from 'vant';
import { appLogin } from '@/utils/appJS';
import { sendMessageToApp } from '@/utils/appBridge';


export const useUserStore = defineStore("user", {
  state: () => ({
    token: getToken(),
    info: getUserInfo(),
    reloadFlag: null,
    addNum: localStorage.getItem("addNum") || 0,
    // 控制联系客服悬浮按钮
    offFloatBtn:true,
    // 保存上一次的 isShowQuota 值，用于检测变化
    lastIsShowQuota: getLastIsShowQuota(),


    // 前置开卡用户信息:
    preOpenCardInfo: getPreOpenCardInfo(),
    preOpenCardPartner: []
    // preOpenCardPartner: import.meta.env.VITE_APP_ENV === 'production' 
    // ? ['2026032403862419'] // 正式
    // : ['2026032432422563'] // 测试
  }),
  // 操作
  actions: {
    SET_TOKEN: function (token) {
      this.token = token;
      setToken(token);
    },
    SET_USER: function (info) {
      this.info = info;
      setUserInfo(info);
      setLastIsShowQuota(info?.isShowQuota)
    },
    SET_ADDNUM: function (addNum) {
      this.addNum = addNum;
      localStorage.setItem("addNum", addNum);
    },
    SET_RELOADFLAG: function (reloadFlag) {
      this.reloadFlag = reloadFlag;
    },
    SET_PRE_OPEN_CARD_INFO: function (info) {
      this.preOpenCardInfo = info;
      info && setPreOpenCardInfo(info);
    },
    // 登录
    Login: function (data) {
      return new Promise((resolve, reject) => {
        login(data)
          .then((res) => {
            this.SET_TOKEN(res.data.appToken);
            resolve();
          })
          .catch((error) => {
            reject(error);
          });
      });
    },
    // 获取用户信息
    GetInfo: function () {
      return new Promise((resolve, reject) => {
        // 先获取 appVersion，判断是否需要检测变化
        if(!this.info) {
          return resolve();
        }
        Promise.all([getInfo(), version()])
          .then(([res, versionRes]) => {
            const appVersionValue = versionRes.data;
            // console.log(666, appVersionValue);
            // console.log(777, this.lastIsShowQuota);
            // 只有当 appVersion 为 true 时，才检测 isShowQuota 的变化
            if (appVersionValue === true) {
              // 检测 isShowQuota 是否有变化
              const newIsShowQuota = res.data?.isShowQuota;
              const oldIsShowQuota = this.lastIsShowQuota;
              if (oldIsShowQuota !== null && oldIsShowQuota !== undefined && newIsShowQuota !== oldIsShowQuota) {
                Dialog.alert({ message: '您的会员有效期已变动' }).then(() => {
                  // 刷新壳子页面
                  this.lastIsShowQuota = null;
                  setLastIsShowQuota(null);

                  sendMessageToApp('reloadUser')
                  setTimeout(()=>{
                    sendMessageToApp('forceRefreshPage')
                  }, 500)
                });
             
                reject(new Error('会员有效期变动，需要重新登录'));
                return;
              }
            }
            
            // 更新保存的 isShowQuota 值
            // localStorage.removeItem('sxg-adpopup-shown');
            this.lastIsShowQuota = res.data?.isShowQuota;
            setLastIsShowQuota(res.data?.isShowQuota);
            this.SET_USER(res.data);
            resolve(res);
          })
          .catch((error) => {
            reject(error);
          });
      });
    },
    // 登出
    FedLogOut: function () {
      return new Promise((resolve) => {
        this.SET_TOKEN(null);
        this.SET_USER(null);
        removeUserInfo();
        removeToken();
        
        this.lastIsShowQuota = null;
        setLastIsShowQuota(null);
        removeLastIsShowQuota();

        this.clearPreOpenCardInfo()

        localStorage.removeItem('noShowLimitUnique');
        localStorage.removeItem('noShowLimitFloat');
        resolve();
      });
    },
    // 清理前置开卡用户信息
    clearPreOpenCardInfo: function () {
      this.preOpenCardInfo = null;
      removePreOpenCardInfo();
      this.token = null;
      removeToken();
    },
  },
  // 获取器
  getters: {},
});
