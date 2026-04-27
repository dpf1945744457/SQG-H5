const keyElement = {
  zhimaScore: [ // 芝麻分
    { text: '700以上', value: 5 },
    { text: '650-700', value: 4 },
    { text: '600-650', value: 3 },
    { text: '500-600', value: 2 },
    { text: '500以下', value: 1 },
    { text: '无', value: 0 }
  ],
  car: [ // 车产
    { text: '全款车', value: 2 },
    { text: '按揭车', value: 1 },
    { text: '无', value: 0 }
  ],
  house: [ // 房产
    { text: '自建房', value: 3 },
    { text: '按揭房', value: 2 },
    { text: '全款房', value: 1 },
    { text: '无', value: 0 }
  ],
  social: [ // 社保
    { text: '连续6个月以上', value: 2 },
    { text: '6个月以内', value: 1 },
    { text: '无', value: 0 }
  ],
  fund: [ // 公积金
    { text: '连续6个月以上', value: 2 },
    { text: '6个月以内', value: 1 },
    { text: '无', value: 0 }
  ],
  workingLen: [ // 工龄
    { text: '连续6个月以上', value: 2 },
    { text: '6个月以内', value: 1 },
    { text: '无', value: 0 }
  ],
  monthlyIncome: [ // 月收入
    { text: '8千以上', value: 3 },
    { text: '3千-8千', value: 2 },
    { text: '3千以内', value: 1 }
  ],
  insurance: [
    { text: '投保寿险2年以上', value: 2 },
    { text: '投保寿险2年以内', value: 1 },
    { text: '无', value: 0 }
  ],
  creditCardLimit: [
    { text: '3万以上', value: 3 },
    { text: '1-3万', value: 2 },
    { text: '1万以内', value: 1 },
    { text: '无', value: 0 }
  ],
  creditCardOverdue: [
    { text: '近一年无逾期', value: 4 },
    { text: '信用良好，无逾期', value: 3 },
    { text: '1年内逾期少于3次且少于90天', value: 2 },
    { text: '1年内逾期超过3次或者90天', value: 1 },
    { text: '无信用卡或贷款', value: 0 }
  ],
  quota: [
    { text: '5000以上', value: 2 },
    { text: '5000以下', value: 1 },
    { text: '无', value: 0 }
  ]
}
export default keyElement