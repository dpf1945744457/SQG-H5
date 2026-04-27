const TokenKey = 'sxg-app-uni-Token'
const UserInfoKey = 'sxg-uni-user-info-token'
const LastIsShowQuotaKey = 'lastIsShowQuota'
const PreOpenCardInfoKey = 'sxg-uni-pre-open-card-info'
const AppVersion = 'app-version'
const AppStore = 'APP_STORE'



// TokenKey-----------------------------------------
export function setToken(token) {
  // console.log('setToken=>', JSON.stringify(token, null, 2));
  return localStorage.setItem(TokenKey, token)
}
export function getToken() {
  const Token = localStorage.getItem(TokenKey)
  if(Token) {
    return Token
  }
  return null
}
export function removeToken() {
  return localStorage.removeItem(TokenKey)
}

// UserInfoKey-----------------------------------------
export function setUserInfo(user) {
  // console.log('user=>', JSON.stringify(user, null, 2));
  return localStorage.setItem(UserInfoKey, JSON.stringify(user))
}
export function getUserInfo() {
  const userInfo = localStorage.getItem(UserInfoKey)
  if(userInfo) {
    return JSON.parse(userInfo)
  }
  return null
}
export function removeUserInfo() {
  return localStorage.removeItem(UserInfoKey)
}


// 用户信息isShowQuota（是否显示额度）---------------------------------------
export function setLastIsShowQuota(value) {  // 保存上一次的 isShowQuota 值
  if (value !== null && value !== undefined) {
    localStorage.setItem(LastIsShowQuotaKey, JSON.stringify(value));
  } else {
    localStorage.removeItem(LastIsShowQuotaKey);
  }
}
export function getLastIsShowQuota() {  // 获取上一次的 isShowQuota 值
  const lastValue = localStorage.getItem(LastIsShowQuotaKey);
  return lastValue !== null ? JSON.parse(lastValue) : null;
}
export function removeLastIsShowQuota() {
  return localStorage.removeItem(LastIsShowQuotaKey);
}


// 前置开卡用户信息-----------------------------------------
export function setPreOpenCardInfo(info) {
  return localStorage.setItem(PreOpenCardInfoKey, JSON.stringify(info))
}
export function getPreOpenCardInfo() {
  const preOpenCardInfo = localStorage.getItem(PreOpenCardInfoKey)
  if(preOpenCardInfo) {
    return JSON.parse(preOpenCardInfo)
  }
  return null
}
export function removePreOpenCardInfo() {
  return localStorage.removeItem(PreOpenCardInfoKey)
}


// AppVersion-----------------------------------------
export function setAppVersion(version) {
  return localStorage.setItem(AppVersion, version)
}
export function getAppVersion() {
  // VERIFY  审核
  // OFFICIAL  正式
  return localStorage.getItem(AppVersion)
}

// AppStore-----------------------------------------
export function setAppStore(data) {
  return localStorage.setItem(AppStore, data)
}
export function getAppStore() {
  return localStorage.getItem(AppStore)
}