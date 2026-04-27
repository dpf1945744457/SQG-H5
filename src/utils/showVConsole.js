/**
 * 长按触摸工具函数
 * 用于处理长按触摸事件，例如触发 VConsole 等调试工具
 */

/**
 * 创建长按处理器
 * @param {Function} callback - 长按触发的回调函数
 * @param {Number} duration - 长按持续时间（毫秒），默认 5000ms
 * @returns {Object} 返回包含 handleTouchStart 和 handleTouchEnd 的对象
 */
export function useLongPress(callback, duration = 5000) {
    let longPressTimer = null
  
    const handleTouchStart = (e) => {
      longPressTimer = setTimeout(() => {
        if (typeof callback === 'function') {
          callback(e)
        }
      }, duration)
    }
  
    const handleTouchEnd = () => {
      if (longPressTimer) {
        clearTimeout(longPressTimer)
        longPressTimer = null
      }
    }
  
    // 清理函数，用于组件卸载时清理定时器
    const cleanup = () => {
      if (longPressTimer) {
        clearTimeout(longPressTimer)
        longPressTimer = null
      }
    }
  
    return {
      handleTouchStart,
      handleTouchEnd,
      cleanup
    }
  }
  
  /**
   * 创建 VConsole 长按处理器（快捷方法）
   * @param {Number} duration - 长按持续时间（毫秒），默认 5000ms
   * @returns {Object} 返回包含 handleTouchStart 和 handleTouchEnd 的对象
   */
  export function useVConsoleLongPress(duration = 5000) {
    return useLongPress(() => {
      if (window.initVConsole) {
        window.initVConsole()
      }
    }, duration)
  }