import { login, getInfo } from '@/api/login'
import { getToken, setToken, removeToken, setUserInfo, removeUserInfo } from '@/utils/auth'

const user = {
  state: {
    token: getToken(),
    info: null,
    reloadFlag: null,
    // xyb调试代码
    // info: {"custIdCard":{"birthday":"1999-10-28","endTime":"2030-01-15","gender":"1","idcard":"440582199910285450","idcardAddr":"广东省汕头市潮南区峡山街道峡山东环路139号59户","idcardBackImg":"https://smx-material.oss-cn-shenzhen.aliyuncs.com/utd-oss/36787a2811d64136960e547f99fa786d1696831203527.jpg","idcardFrontImg":"https://smx-material.oss-cn-shenzhen.aliyuncs.com/utd-oss/bde614acef0448fe91082e17f21b24761696831196944.jpg","name":"周旭铭","nation":"汉","office":"汕头市公安局潮南分局","startTime":"2020-01-15"},"hasVip":false,"useDevice":{},"custInfo":{"avatar":"https://smx-material.oss-cn-shenzhen.aliyuncs.com/utd-oss/a0f95c4a2139439daec171a6eec0cfc41696831133675.jpeg","company":"塞日信","companyAddr":"粤海街道","companyCity":"深圳市","companyDistrict":"南山区","companyPosition":"1","companyProvince":"广东省","companyTele":"87781364","contacts":[{"relationshipName":"父母","phone":"13692393256","name":"周爱华","index":1,"relationship":"parent"},{"relationshipName":"朋友","phone":"13670549265","name":"周六","index":2,"relationship":"friend"}],"education":"5","liveAddr":"","liveCity":"","liveDistrict":"","liveProvince":"","liveStatus":"","marriage":"","spouseCompany":"","spouseIdcard":"","spouseName":"","spousePhone":""},"phone":"13670549271","organId":0,"id":22,"partnerId":1,"flow":"FINISH","custFace":{"faceImg":"https://smx-material.oss-cn-shenzhen.aliyuncs.com/utd-oss/14ce87d3644248eeb2cc2faa062f60d11696831215532.jpeg","faceMsg":"SUCCESS","faceScore":"96.24","faceStatus":"PASS"},"status":"VALID"}
  },
  mutations: {
    SET_TOKEN: (state, token) => {
      state.token = token
    },
    SET_USER: (state, info) => {
      state.info = info
    },
    SET_RELOADFLAG: (state, reloadFlag) => {
      state.reloadFlag = reloadFlag
    }
  },
  actions: {
    // 登录
    Login({ commit }, data) {
      return new Promise((resolve, reject) => {
        login(data).then(res => {
          setToken(res.data.appToken)
          commit('SET_TOKEN', res.data.appToken)
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },
    // 获取用户信息
    GetInfo({ commit, state }) {
      return new Promise((resolve, reject) => {
        getInfo().then(res => {
          commit('SET_USER', res.data)
          setUserInfo(res.data)
          resolve(res)
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 登出
    FedLogOut({ commit }) {
      return new Promise(resolve => {
        commit('SET_TOKEN', '')
        removeUserInfo() 
        removeToken()
        commit('SET_USER', null)
        resolve()
      })
    }
  }
}

export default user
