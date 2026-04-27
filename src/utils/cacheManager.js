import cache from '@/plugins/cache'


/**
 * 清除所有API缓存
 */
export function clearAllApiCache() {
  const keys = Object.keys(localStorage)
  keys.forEach(key => {
    if (key.startsWith('api_cache_')) {
      localStorage.removeItem(key)
    }
  })
  console.log('[接口所有缓存清理] 已清除所有API缓存')
}

/**
 * 清除过期缓存
 */
export function clearExpiredCache() {
  const keys = Object.keys(localStorage)
  let count = 0
  keys.forEach(key => {
    if (key.startsWith('api_cache_')) {
      try {
        const data = JSON.parse(localStorage.getItem(key))
        if (data.expireTime && Date.now() > data.expireTime) {
          localStorage.removeItem(key)
          count++
        }
      } catch (e) {
        // 解析失败，删除该缓存
        localStorage.removeItem(key)
      }
    }
  })
  console.log(`[过期缓存] 已清除 ${count} 个过期缓存`)
}