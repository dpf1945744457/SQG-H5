import request from '@/utils/request'
import { anotherService } from '@/utils/request'
// 积分中心模块------------------------------------


// 获取用户可用积分
export const postUserPointApi = (data) => {
  return request({
      url: '/utd/userPoint/total',
      method: 'get',
      params: data
  })
}

// 积分明细
export const postUserPointDetailApi = (data) => {
  return request({
      url: '/utd/userPoint/detail/list',
      method: 'post',
      data: data
  })
}


// 查询用户签到天数
export const getUserSignDayApi = (data) => {
    return request({
      url: '/utd/userSign/getSignDay',
      method: 'get',
      params: data,
    })
}

// 开始签到列表
export const getSignListApi = (data) => {
  return request({
    url: '/utd/userSign/list',
    method: 'get',
    params: data,
  })
}

// 签到
export const postUserStartSignApi = (data) => {
  return request({
      url: '/utd/userSign/start/sign',
      method: 'post',
      data: data
  })
}

// 赚积分(任务列表)
export const getUserPointTaskListApi = (data) => {
  return request({
    url: '/utd/userPoint/taskList',
    method: 'get',
    params: data,
  })
}

// 查询今天星期几
export const getTodayInfoApi = () => {
  return request({
    url: '/utd/userSign/todayInfo',
    method: 'get',
  })
}