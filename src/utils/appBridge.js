const u = navigator.userAgent;
const isAndroid = u.indexOf("Android") > -1 || u.indexOf("Adr") > -1; //android终端
const isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端

// 获取环境
const getEnvironment = function () {
  return new Promise((resolve) => {
    uni.getEnv(function (res) {
      resolve(res);
    });
  });
};

// 监听消息接收  app发送给H5
export const receiveMessageFromApp = (name, callback) => {
  // 针对ios提审失败，对窗体的打开方式进行兼容性处理
  if (isiOS) {
    if (name == "otherWebView") name = "otherWebView";
  }
  window[name] = callback;
};

// 监听消息发送  H5发送消息到app
export const sendMessageToApp = (name, params, callback) => {
  const ua = navigator.userAgent.toLowerCase();
  const currentPath = window.location.pathname;
  // 如果是协议展示页面或不在App环境，直接返回
  if (currentPath.includes("/agreement")) {
    return;
  }

  if (ua.includes("miniprogram")) return;
  if (ua.includes("qsh-flutter")) {
    const payload = {
      action: name,
      data: { ...(params || {}) },
      tabIndex: window.tabIndex,
      isOtherWV: window.isOtherWV,
    };
    console.log("[sendMessageToApp] 发送到 App:", JSON.stringify(payload, null, 2));
    //
    if(window.flutter_inappwebview) {
      flutter_inappwebview.callHandler(name, { ...params }).then((data) => {
        callback && callback(data);
      });
    } else if (window.NativeBridge && typeof window.NativeBridge.postMessage === 'function') {
      window.NativeBridge.postMessage(JSON.stringify(payload));
      callback && callback();
    } else {
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('[sendMessageToApp] Flutter: NativeBridge not found, message not sent.');
      }
    }
  } else if (ua.includes("qsh-uni")) {
    if (window.tabIndex !== undefined || window.isOtherWV) {
      uni.postMessage({
        data: {
          action: name,
          data: { ...params },
          tabIndex: window.tabIndex,
          isOtherWV: window.isOtherWV,
        },
      });
    }
  }
};
