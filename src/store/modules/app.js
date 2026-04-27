const app = {
  state: {
    isIosMoveBack: false,
    theme: 'redTheme',
    memberPopup: false,
    appVersion: ''
  },
  mutations: {
    SET_ISIOSMOVEBACK: (state, isBack) => {
      state.isIosMoveBack = isBack
    },
    THEME_CHANGE(state, theme) {
      state.theme = theme
    },
    MEMBER_POPUP: (state, show) => {
      state.memberPopup = show
    },
    SET_APP_VERSION: (state, version) => {
      state.appVersion = version
    }
  },
  actions: {
    themeChange({
      commit
    }, theme) {
      commit('THEME_CHANGE', theme)
    }
  }
}
export default app