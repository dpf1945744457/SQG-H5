import global from '@/constant/Global'



const onDownload = (progress_cb, isOfficial) => {
  let userAgent = navigator.userAgent.toLowerCase()
  let link = ''
  if (userAgent.indexOf('iphone') > -1 || userAgent.indexOf('ipad') > -1) {
    // 苹果浏览器 => ios应用市场
    setTimeout(function () {
      const iosLink = global.IOS_DOWN_LINK
      if (window.open(iosLink, '_blank')) {
        // 如果成功打开新窗口，则保持
      } else {
        // 如果无法打开新窗口，使用当前窗口跳转
        location.href = iosLink
      }
    }, 500)
  } else {
    // 安卓浏览器 => 下载链接
    // location.href = global.ANDRIOD_DOWN_LINK
    if (isOfficial) {   // 渠道（正式）
      link = global.ANDRIOD_DOWN_LINK
    } else {            // 非渠道（审核）
      link = global.ANDRIOD_VRIFY_DOWN_LINK
    }

    location.href = link
  }
}
export default onDownload
