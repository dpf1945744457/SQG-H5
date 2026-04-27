import { getToday } from '@/utils/date'
const channelKey = 'utd-channel'
const productKey = 'utd-product'
import { submitPvUv, submitPvUvProduct, submitNewPvUvProduct } from '@/api/base'
export const pvuvOutside = channel => {
  const data = {
    objectType: 'PARTNER',
    objectId: channel
  }
  const dateStr = localStorage.getItem(channelKey + channel)
  if (!dateStr || dateStr !== getToday()) {
    localStorage.setItem(channelKey + channel, getToday())
    submitPvUv({ visitType: 'UV', ...data })
  }
  submitPvUv({ visitType: 'PV', ...data })
}

export const pvuvOutsideProduct = channel => {
  const data = {
    objectType: 'PARTNER',
    objectId: channel
  }
  const dateStr = localStorage.getItem(channelKey + channel)
  if (!dateStr || dateStr !== getToday()) {
    localStorage.setItem(channelKey + channel, getToday())
    submitPvUvProduct({ visitType: 'UV', ...data })
  }
  submitPvUvProduct({ visitType: 'PV', ...data })
}

export const pvuvInside = (productId, userId) => {
  const key = productKey + productId + '_' + userId
  const data = {
    objectType: 'PRODUCT',
    objectId: productId,
    userId
  }
  const dateStr = localStorage.getItem(key)
  if (!dateStr || dateStr !== getToday()) {
    localStorage.setItem(key, getToday())
    submitPvUv({ visitType: 'UV', ...data })
  }
  submitPvUv({ visitType: 'PV', ...data })
}

export const pvuvInsideProduct = (productId, userId) => {
  const key = productKey + productId + '_' + userId
  const data = {
    objectType: 'PRODUCT',
    objectId: productId,
    userId
  }
  const dateStr = localStorage.getItem(key)
  if (!dateStr || dateStr !== getToday()) {
    localStorage.setItem(key, getToday())
    submitPvUvProduct({ visitType: 'UV', ...data })
  }
  submitPvUvProduct({ visitType: 'PV', ...data })
  submitNewPvUvProduct({ visitType: 'PV', ...data })
}
