const bankList = [
  { code: 'zhaoshang', bankName: '招商银行' },
  { code: 'jiaotong', bankName: '交通银行' },
  { code: 'nongye', bankName: '农业银行' },
  { code: 'gongshang', bankName: '工商银行' },
  { code: 'jianshe', bankName: '建设银行' },
  { code: 'jianshe', bankName: '中国建设银行' },
  { code: 'zhongguo', bankName: '中国银行' },
  { code: 'xingye', bankName: '兴业银行' },
  { code: 'zhongxin', bankName: '中信银行' },
  { code: 'guangfa', bankName: '广发银行' },
  { code: 'shanghai', bankName: '上海银行' },
  { code: 'pingan', bankName: '平安银行' },
  { code: 'minsheng', bankName: '民生银行' },
  { code: 'pufa', bankName: '浦东发展银行' },
  { code: 'beijing', bankName: '北京银行' },
  { code: 'huaxia', bankName: '华夏银行' },
  { code: 'youchu', bankName: '邮储银行' },
  { code: 'youchu', bankName: '邮政储蓄银行' }
]
export const bankCode = name => {
  const bank = bankList.filter(
    item => item.bankName.indexOf(name) > -1 || name.indexOf(item.bankName) > -1
  )
  return bank.length > 0 ? bank[0].code : 'other'
}
