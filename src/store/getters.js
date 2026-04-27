const getters = {
  token: state => state.user.token,
  userInfo: state => state.user.info,
  isIosMoveBack: state => state.app.isIosMoveBack,
  memberPopup: state => state.app.memberPopup,
  appVersion: state => state.app.appVersion
}
export default getters