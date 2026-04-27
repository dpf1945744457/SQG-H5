import { Toast } from "vant"
var u = navigator.userAgent;
var isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1 //android终端
var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/) //ios终端
//自定义JS注册事件监听 connectWebViewJavascriptBridge 方法名可改
function connectWebViewJavascriptBridge(callback) {
  if (isiOS) {
    if (window.WebViewJavascriptBridge) {
      return callback(window.WebViewJavascriptBridge)
    }
    if (window.WVJBCallbacks) {
        return window.WVJBCallbacks.push(callback)
    }
    window.WVJBCallbacks = [callback]
    var WVJBIframe = document.createElement('iframe')
    WVJBIframe.style.display = 'none'
    WVJBIframe.src = 'https://__bridge_loaded__'
    document.documentElement.appendChild(WVJBIframe)
    setTimeout(function () {
        document.documentElement.removeChild(WVJBIframe)
    }, 0)
  }
}

//注册回调函数，第一次连接时调用 初始化函数 connectWebViewJavascriptBridge和上面一致
// connectWebViewJavascriptBridge(function(jsbridge) {
//   //初始化 必须有 Android 通过 JSBridge 调用 默认JS bridge.init bridgeWebView.send调用
//   if(isAndroid) {
//     jsbridge.init(function(message, callback) {
//       callback({'Javascript Responds': 'Android调用JS初始化方法!'})
//     })
//   }
//   // ios无需以上步骤
// })

export default  {
  registerHandler: function(name, fun) {
    connectWebViewJavascriptBridge(function(jsbridge){
      jsbridge.registerHandler(name, function(data, responseCallback) {
          responseCallback(fun(data))
      })
    })
  },
  callHandler: function(name, data, fun) {
    // if(name === 'oneKeyLogin') {
    //   Toast.loading({
    //     message: '登录中...',
    //     duration: 1000
    //   })
    // }
    connectWebViewJavascriptBridge(function(jsbridge){
      jsbridge.callHandler(name, data, function(data) {
        fun(data)
      })
    })
  }
}