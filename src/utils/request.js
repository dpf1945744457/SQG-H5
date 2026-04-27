import axios from 'axios'
import { getToken, setToken, removeToken, getAppVersion, getAppStore } from '@/utils/auth'
import { showCustomDialog } from '@/utils/requestDialog'
import cache from '@/plugins/cache'
import { tansParams } from '@/utils/common'
import { Toast, Notify, Dialog } from 'vant'
import JsBridge from '@/utils/JsBridge'
import { appLogin } from '@/utils/appJS'
import store from '@/store'
import { useUserStore } from '@/stores'
// 是否显示重新登录
export let isRelogin = { show: false }
import { sendMessageToApp } from '@/utils/appBridge'
// const { proxy } = getCurrentInstance();

// 添加请求计数器
let loadingCount = 0

axios.defaults.headers['Content-Type'] = 'application/json;charset=utf-8'
// 创建axios实例
const service = axios.create({
  // axios中请求配置有baseURL选项，表示请求URL公共部分
  baseURL: import.meta.env.VITE_APP_BASE_API,
  // 超时
  timeout: 30000
})

const anotherService = axios.create({
  baseURL: import.meta.env.VITE_APP_ANOTHER_API,
  timeout: 30000
})

// 发布订阅
class EventEmitter {
  constructor() {
    this.event = {}
  }
  on(type, cbres, cbrej) {
    if (!this.event[type]) {
      this.event[type] = [[cbres, cbrej]]
    } else {
      this.event[type].push([cbres, cbrej])
    }
  }

  emit(type, res, ansType) {
    if (!this.event[type]) return
    else {
      this.event[type].forEach(cbArr => {
        if (ansType === 'resolve') {
          cbArr[0](res)
        } else {
          cbArr[1](res)
        }
      })
    }
  }
}

// 根据请求生成对应的key
function generateReqKey(config, hash) {
  const { method, url, params, data } = config
  return [method, url, JSON.stringify(params), JSON.stringify(data), hash].join('&')
}
// 新增：生成缓存key（不包含hash，使缓存在不同页面间共享）
function generateCacheKey(config) {
  const { method, url, params, data } = config

  // 处理 params：如果是 undefined 或 null，使用空字符串
  let paramsStr = ''
  if (params !== undefined && params !== null) {
    paramsStr = JSON.stringify(params)
  }
  
  // 处理 data：如果已经是字符串，直接使用；如果是对象，序列化
  let dataStr = ''
  if (data !== undefined && data !== null) {
    if (typeof data === 'string') {
      dataStr = data
    } else if (data instanceof FormData) {
      // FormData 特殊处理，使用时间戳
      dataStr = 'formdata'
    } else {
      dataStr = JSON.stringify(data)
    }
  }

  return `api_cache_${method}_${url}_${paramsStr}_${dataStr}`
}
// 新增：检查接口缓存是否有效
function isCacheValid(cacheData) {
  if (!cacheData) return false
  if (!cacheData.expireTime) return false
  return Date.now() < cacheData.expireTime
}

// 存储已发送但未响应的请求
const pendingRequest = new Set()
// 发布订阅容器
const ev = new EventEmitter()

// function replaceBaseURL(config) {
//   if (config.url.indexOf('/product') == 0) {
//     // 判断是否生产环境
//     const isProduction = import.meta.env.VITE_APP_ENV === 'production'
//     config.baseURL = '/another-api'
//     if (isProduction) {
//       config.baseURL = 'https://testnewopenapi.joyhui.com'
//     }
//     return config
//   } else {
//     return config
//   }
// }

function setupInterceptors(instance) {
  // request拦截器
  instance.interceptors.request.use(
    async config => {
      // console.log('config', config)
      // 判断网络状态
      if (navigator.connection) {
        if (!navigator.onLine || navigator.connection.downlink < 1) {
          Toast.fail({
            duration: 1000,
            message: '当前网络可能不流畅，请稍后重试'
          })
          const error = new Error('Network not available')
          error.__isCanceled = true
          return Promise.reject(error)
        }
      }


      // ========== 新增：缓存逻辑 ==========
      // 检查是否启用缓存
      // if (config.cache) {
      //   // console.log('config.cache666', config.cache)
      //   const cacheKey = generateCacheKey(config)
      //   const cachedData = cache.local.getJSON(cacheKey)
        
      //   // 如果有有效缓存，直接返回缓存数据
      //   if (isCacheValid(cachedData)) {
      //     console.log(`[缓存命中] ${config.url}`, cachedData.data)
          
      //     // 标记为使用缓存
      //     config.__useCache = true
      //     config.__cacheData = cachedData.data
          
      //     // 创建一个模拟的响应对象
      //     return Promise.reject({
      //       type: 'cacheHit',
      //       data: cachedData.data,
      //       config: config
      //     })
      //   }
      // }
      // ========== 缓存逻辑结束 ==========



      // config = replaceBaseURL(config)
      let hash = location.hash
      // 生成请求Key
      let reqKey = generateReqKey(config, hash)
      // if (pendingRequest.has(reqKey)) {
      //   // 如果是相同请求,在这里将请求挂起，通过发布订阅来为该请求返回结果
      //   // 这里需注意，拿到结果后，无论成功与否，都需要return Promise.reject()来中断这次请求，否则请求会正常发送至服务器
      //   let res = null
      //   try {
      //     // 接口成功响应
      //     res = await new Promise((resolve, reject) => {
      //       ev.on(reqKey, resolve, reject)
      //     })
      //     return Promise.reject({
      //       type: 'limiteResSuccess',
      //       val: res
      //     })
      //   } catch (limitFunErr) {
      //     // 接口报错
      //     return Promise.reject({
      //       type: 'limiteResError',
      //       val: limitFunErr
      //     })
      //   }
      // } else {
      // 将请求的key保存在config
      config.pendKey = reqKey
      pendingRequest.add(reqKey)

      // 是否需要设置 token
      const isToken = (config.headers || {}).isToken === false
      // 是否需要防止数据重复提交
      if (getToken() && !isToken) {
        config.headers['appToken'] = getToken() // 让每个请求携带自定义token 请根据实际情况自行修改
      }
      var u = navigator.userAgent
      var isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1 //android终端
      config.headers['DL_CHANNEL'] = getAppStore() // 该app上传的应用商店
      config.headers['APP_OS'] = isAndroid ? 'ANDROID' : 'IOS' // 当前请求系统
      config.headers['APP_VERSION'] = getAppVersion()
      try {
        config.headers['version'] = plus?.runtime.version
        config.headers['versionNum'] = Number(
          plus?.runtime.version.replace('v', '').split('.').join('')
        )
      } catch (e) {}
      if (config.loading) {
        loadingCount++
        if (loadingCount === 1) {
          Toast.loading({
            duration: 0,
            message: '加载中...',
            forbidClick: true
          })
        }
      }
      // }

      return config
    },
    error => {
      Promise.reject(error)
    }
  )

  // 响应拦截器
  instance.interceptors.response.use(
    function (res) {
      if (res.config && res.config.__isCanceled) {
        return Promise.reject(res.config)
      }
      // 将拿到的结果发布给其他相同的接口
      // handleSuccessResponse_limit(response);
      if (res.config && res.config.loading) {
        loadingCount--
        if (loadingCount <= 0) {
          loadingCount = 0
          Toast.clear()
        }
      }

      const code = res.data.rspCode
      const msg = res.data.rspMsg
      // 获取错误信息
      // 二进制数据则直接返回
      if (res.request.responseType === 'blob' || res.request.responseType === 'arraybuffer') {
        // 此处暂时不知道什么意思 不处理重复请求
        handleSuccessResponse_limit(res)
        return res.data
      }
      if (code === '0000') {
        handleSuccessResponse_limit(res)
        //   showCustomDialog(res.statusText, '/my/bill');

        // ========== 新增：保存缓存 ==========
        // if (res.config.cache) {
        //   const cacheKey = generateCacheKey(res.config)
        //   const cacheTime = res.config.cacheTime || 30 * 60 * 1000 // 默认30分钟
          
        //   const cacheData = {
        //     data: res.data,
        //     expireTime: Date.now() + cacheTime,
        //     createTime: Date.now()
        //   }
          
        //   cache.local.setJSON(cacheKey, cacheData)
        //   // console.log(`[缓存保存] ${res.config.url}, 过期时间: ${cacheTime}ms`)
        // }
        // ========== 缓存保存结束 ==========
        return Promise.resolve(res.data)
      } else if (code === '0005' || code === '0004') {
        /* else if (code === '9991') {
        showCustomDialog(res.data.rspMsg, '/my/bill')
        // return Promise.reject('Error 9991');
        return handleErrorResponse_limit(res, 'error')
      }  */
        if (res.data.apiCode !== 'AP224') {
          // 外部回收 ，特殊处理
          Dialog.alert({
            message: '请先登录'
          }).then(() => {
            // store.dispatch("FedLogOut").then((res) => {
            //   sendMessageToApp("logout");
            //   let timer = setTimeout(() => {
            //     appLogin();
            //     clearTimeout(timer);
            //     timer = null;
            //   }, 1000);
            // });
            useUserStore()
              .FedLogOut()
              .then(res => {
                sendMessageToApp('logout')
                // let timer = setTimeout(() => {
                //   appLogin();
                //   clearTimeout(timer);
                //   timer = null;
                // }, 1000);
              })
          })
        }
        return handleErrorResponse_limit(res, 'error')
      }
      // else if (res.data.apiCode === 'MK021' && code === '9998') {
      //   return res.data
      // }
      else {
        Dialog.alert({
          message: msg ? msg : '请求失败'
        }).then(() => {
          // on close
        })
        // return Promise.reject(msg);
        return handleErrorResponse_limit(res, msg)
      }
    },
    function (error) {
      // ========== 新增：处理缓存命中的情况 ==========
      if (error.type === 'cacheHit') {
        // 返回缓存数据
        return Promise.resolve(error.data)
      }
      // ========== 缓存处理结束 ==========


      if (error.config && error.config.loading) {
        loadingCount--
        if (loadingCount <= 0) {
          loadingCount = 0
          Toast.clear()
        }
      }
      return handleErrorResponse_limit(error)
    }
  )
}

// 接口响应成功
function handleSuccessResponse_limit(response) {
  const reqKey = response.config.pendKey
  if (pendingRequest.has(reqKey)) {
    let x = null
    try {
      x = JSON.parse(JSON.stringify(response))
    } catch (e) {
      x = response
    }
    pendingRequest.delete(reqKey)
    ev.emit(reqKey, x.data, 'resolve')
    delete ev.reqKey
  }
}

// 接口走失败响应
function handleErrorResponse_limit(error, msg) {
  if (error.config.url === '/utd/app/config/version/latest') {
    return Promise.reject(error)
  }
  if (error && error.__isCanceled) {
    return Promise.reject(error)
  }
  if (error.type && error.type === 'limiteResSuccess') {
    return Promise.resolve(error.val)
  } else if (error.type && error.type === 'limiteResError') {
    return Promise.reject(error.val)
  } else {
    // 错误处理中不再直接清除loading，由计数器统一管理
    // console.log(111, JSON.stringify(error, null, 2))
    if (!msg) {
      let { message } = error
      if (message == 'Network Error') {
        message = '后端接口连接异常'
      } else if (message.includes('timeout')) {
        message = '系统接口请求超时'
      } else if (message.includes('Request failed with status code')) {
        message = '系统接口' + message.substr(message.length - 3) + '异常'
      }
      Dialog.alert({
        message: message ? message : '登录失效，请重新登录'
      }).then(() => {
        // on close
      })
    }

    const reqKey = error.config.pendKey
    if (pendingRequest.has(reqKey)) {
      let x = null
      try {
        x = JSON.parse(JSON.stringify(error))
      } catch (e) {
        x = error
      }
      pendingRequest.delete(reqKey)
      ev.emit(reqKey, x, 'reject')
      delete ev.reqKey
    }
  }
  return Promise.reject(msg || error)
}

setupInterceptors(service)
setupInterceptors(anotherService)

// 响应拦截器
// service.interceptors.response.use(
//   (res) => {
//     Toast.clear(); // 清除加载中
//     const code = res.data.rspCode;
//     const msg = res.data.rspMsg;
//     // 获取错误信息
//     // 二进制数据则直接返回
//     if (
//       res.request.responseType === "blob" ||
//       res.request.responseType === "arraybuffer"
//     ) {
//       return res.data;
//     }
//     if (code === "0000") {
//       return Promise.resolve(res.data);
//     } else if (code === "0005" || code === "0004") {
//       if (res.data.apiCode !== "AP224") {
//         // 外部回收 ，特殊处理
//         Dialog.alert({
//           message: "请先登录",
//         }).then(() => {
//           store.dispatch("FedLogOut").then((res) => {
//             sendMessageToApp("logout");
//             let timer = setTimeout(() => {
//               appLogin();
//               clearTimeout(timer);
//               timer = null;
//             }, 1000);
//           });
//         });
//       }
//       return Promise.reject("error");
//     }
//     // else if (res.data.apiCode === 'MK021' && code === '9998') {
//     //   return res.data
//     // }
//     else {
//       Dialog.alert({
//         message: msg ? msg : "请求失败",
//       }).then(() => {
//         // on close
//       });
//       return Promise.reject(msg);
//     }
//   },
//   (error) => {
//     Toast.clear(); // 清除加载中
//     let { message } = error;
//     if (message == "Network Error") {
//       message = "后端接口连接异常";
//     } else if (message.includes("timeout")) {
//       message = "系统接口请求超时";
//     } else if (message.includes("Request failed with status code")) {
//       message = "系统接口" + message.substr(message.length - 3) + "异常";
//     }
//     Dialog.alert({
//       message: message ? message : "登录失效，请重新登录",
//     }).then(() => {
//       // on close
//     });
//     return Promise.reject(error);
//   }
// );

export default service
export { anotherService }
