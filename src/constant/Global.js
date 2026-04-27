import { getAppVersion } from '@/utils/auth'

// 常量配置
const global = {
  ENV_PROD: import.meta.env.VITE_APP_ENV === 'production',
  APP_TITLE: import.meta.env.VITE_APP_TITLE,
  isiOS: !!navigator.userAgent.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/), //ios端
  isAndroid: navigator.userAgent.indexOf('Android') > -1 || navigator.userAgent.indexOf('Adr') > -1, //android端
  // 微信端, qq端
  isMiniProgram:
    navigator.userAgent.indexOf('miniProgram') > -1 ||
    navigator.userAgent.toLowerCase().indexOf('micromessenger') > -1 ||
    navigator.userAgent.indexOf('qq/') > -1 ||
    navigator.userAgent.toLowerCase().indexOf('qq/') > -1,
  GOODS_LIST_STYLE: 'goods-list-style',
  ACTIVE_LIST: [
    { phone: '恭喜尾号3987已激活额度，成功借款15000元' },
    { phone: '恭喜尾号7890获取提额特权，额度提升5000元' },
    { phone: '平台不收任何费用，近期诈骗案件高发，谨防上当受骗' },
    { phone: '恭喜尾号1880已激活额度，成功借款30000元' },
    { phone: '恭喜尾号1880已激活额度，成功借款9000元' },
    { phone: '平台新上贷款产品，随借随还，在线申请不收任何费用' },
    { phone: '恭喜尾号5290已激活额度，成功借款18000元' },
    { phone: '恭喜尾号6650获取提现特权，成功借款10000元' }
  ],
  MENU_PATH: [
    { path: '/', name: 'HOME', index: '0' },
    { path: '/points', name: 'points', index: '2' },
    // { path: '/goods/classify', name: 'classify', index: '2' },
    { path: '/limit', name: 'limit', index: '3' },
    { path: '/member', name: 'member', index: '4' },
    { path: '/my', name: 'My', index: '5' },
  ],
  SORT_DESC: 'DESC', // 倒序
  SORT_ASC: 'ASC', // 顺序
  CREDIT_BACK: 'CREDIT_BACK',
  LOCAL_ROUTER_PATH: 'router_path',
  AD_POSITION_HOME_TOP: 'HOME_TOP', // 首页顶部
  AD_POSITION_HOME_POPUP: 'HOME_POPUP', // 首页弹框
  AD_POSITION_HOME_POPUP_QUOTA: 'HOME_POPUP_QUOTA', // 首页-弹窗-获取额度
  AD_POSITION_HOME_PRODUCT: 'HOME_PRODUCT', // 首页产品位
  AD_POSITION_HOME_BANNAR: 'HOME_BANNAR', // 首页bannar
  AD_POSITION_HOME_ML_BANNAR: 'HOME_ML_BANNAR', // 首页中左bannar
  AD_POSITION_HOME_MRT_BANNAR: 'HOME_MRT_BANNAR', // 首页中右上bannar
  AD_POSITION_HOME_MRB_BANNAR: 'HOME_MRB_BANNAR', // 首页中右下bannar
  AD_POSITION_HOME_MEMBER: 'HOME_MEMBER', // 首页会员位
  AD_POSITION_HOME_WELFARE: 'HOME_WELFARE', // 首页福利位
  AD_POSITION_INSTALLMENT_PRODUCT: 'INSTALLMENT_PRODUCT', // 分期页产品位
  AD_POSITION_INSTALLMENT_WELFARE: 'INSTALLMENT_WELFARE', // 分期页福利位
  AD_POSITION_HOME_MIDDLE: 'HOME_MIDDLE', // 我的页面广告位
  AD_POSITION_MY: 'MY', // 我的页面广告位
  AD_POSITION_BORROW: 'BORROW', // 借钱广告位
  AD_POSITION_MY_QUOTA: 'MY_QUOTA', // 我的也额度广告位
  AD_POSITION_MEMBER: 'MEMBER', // 会员广告位
  AD_POSITION_GIFTBAG: 'GIFTBAG', // 礼包广告位
  AD_POSITION_HOME_MIDDLE: 'HOME_MIDDLE', // 首页广告位顶部
  AD_POSITION_HOME_ARR: 'HOME_ARR', // 首页广告合集
  AD_POSITION_HOME_ARR_SET: 'HOME_ARR_SET', // 首页广告合集-参数设置
  AD_POSITION_CLASSIFY_BANNER: 'CLASSIFY_BANNER', // 分类页banner
  GOODS_REGION_RECOMMEND: 'RECOMMEND', // 商品推荐区域
  GOODS_REGION_MENBER_ONLY: 'MENBER_ONLY', // 商品推荐区域
  GOODS_REGION_MENBER_BENNEFITS: 'MENBER_BENNEFITS', // 商品推荐区域
  GOODS_REGION_NEW: 'NEW', // 商品推荐区域
  GOODS_REGION_FOLLOW: 'FOLLOW', // 猜你喜欢
  GOODS_REGION_HOT_LIST: 'HOT_LIST', // 热卖榜单
  GOODS_REGION_BLOCK_FARMERS: 'BLOCK_FARMERS', // 限时特惠
  GOODS_REGION_BLOCK_GIFTBAG: 'BLOCK_GIFTBAG', // 礼包购
  GOODS_REGION_BLOCK_NEWCARD: 'BLOCK_NEWCARD', // 入会礼
  GOODS_REGION_BLOCK_FREENEW: 'BLOCK_FREENEW', // 爆款秒杀
  GOODS_REGION_BLOCK_ZEROBUY: 'BLOCK_ZEROBUY', // 0元购
  YEAR_GIFT: 'YEAR_GIFT', // 新春年货礼
  NEW_ELE_GIFT: 'NEW_ELE_GIFT', // 焕新潮电礼
  URL_TYPE_IN_URL: 'IN_URL', // 内部连接
  URL_TYPE_OUT_URL: 'OUT_URL', // 外部连接
  REGION_TYPE_MY: 'MY', // 我的
  REGION_TYPE_HOME: 'HOME', // 首页中间
  REGION_TYPE_HOT: 'HOT', // 热门
  REGION_TYPE_HOME_MAIN_PRODUCR: 'HOME_MAIN_PRODUCT', // 首页主产品
  REGION_TYPE_INSTALLMENT: 'INSTALLMENT', // 分期页
  GUIDE_JOIN_PRODUCT: 'GUIDE_JOIN_PRODUCT', // 引导联登产品
  GUIDE_WHOLE_PRODUCT: 'GUIDE_WHOLE_PRODUCT', // 引导全流程产品
  GUIDE_LOAN_PRODUCT: 'GUIDE_LOAN_PRODUCT', // 现金借款引导
  ICON_FUN_MY: 'MY', // 我的页面icon
  ICON_FUN_MY_QUOTA: 'MY_QUOTA', // 我的额度icon
  ICON_FUN_APP_HOME: 'APP_HOME', // 首页icon
  ICON_FUN_APP_HOME_FUN: 'APP_HOME_FUN', // 首页吃喝玩乐icon
  ICON_FUN_SHOP_HOME: 'SHOP_HOME', // 购买页icon
  ICON_FUN_GIFTBAG: 'GIFTBAG', // 礼包页icon
  USER_FLOW_IDCARD: 'IDCARD', //待实名
  USER_FLOW_FINISH: 'FINISH', //完成授信
  USER_FLOW_INFO: 'INFO', //需要录入基础信息
  USER_FLOW_IDCARD_NAME: 'CreditFacilities', // 授信页面name
  USER_FLOW_INFO_NAME: 'CustInfoResult', // 授信页面name
  PAY_TYPE_BILLPAY: 'BILLPAY', //支付类型，账单支付
  PAY_TYPE_CREDITSALES: 'CREDITSALES', //支付类型，白条支付
  PAY_TYPE_ALIPAY: 'ALIPAY', //支付类型，支付宝支付
  PAY_TYPE_WECHATPAY: 'WECHATPAY', //支付类型，微信支付
  PAY_TYPE_QUICKPAY: 'QUICKPAY', //快捷支付
  PAY_TYPE_MEMBERPAY: 'MEMBERPAY', //会员支付支付
  DEFAULT_CHANNEL: 'C004', // 默认渠道 恰客
  CASHIER_SPEND_RECHARGE: 'SPEND_RECHARGE', // 话费充值
  CASHIER_EQUITY: 'EQUITY', // 权益类
  CASHIER_VIP_BUY: 'VIP_BUY', // 会员购买
  CASHIER_GOODS_ORDER: 'GOODS_ORDER', // 商品订单
  CASHIER_POINTS_ORDER: 'POINTS_ORDER', // 积分订单
  CASHLOAN_PRODUCT: 3, // 悦享付
  CREDITSALES_PRODUCT: 1, // 白条
  CONSUME_INSTALMENT_PRODUCT: 4, // 汇有米
  LOCAL_CREDIT_PRODUCT: 'creditProduct', // 授信产品
  APP_VERSION_VERIFY: 'VERIFY',
  APP_VERSION_OFFICIAL: 'OFFICIAL',
  CASH_NOT_APPLY: 'CASH-NOT-APPLY', // 悦享付未申请
  CASH_USE: 'CASH-USE', // 悦享付领用
  CASH_VERIFY: 'CASH-VERIFY', // 悦享付审核中
  CASH_REPAYMENT: 'CASH-REPAYMENT', // 悦享付还款
  AD_POSITION_CASH_PRODUCT_LIST: 'CASH_PRODUCT_LIST', // 悦享付申请列表广告
  Lucky_Koi: 'Lucky_Koi', // 幸运锦鲤过期时间参数（参数管理设置）
  HomeDialogCount: 'HomeDialogCount',
  EDUCATION_OPTIONS: [
    // 学历
    { text: '初中', value: '1' },
    { text: '高中', value: '2' },
    { text: '中专', value: '3' },
    { text: '专科', value: '4' },
    { text: '本科', value: '5' },
    { text: '硕士', value: '6' },
    { text: '博士及以上', value: '7' }
  ],
  COMPANY_POSITION_OPTIONS: [
    // 职业
    { text: '上班族', value: '1' },
    { text: '企业主', value: '2' },
    { text: '个体户', value: '3' },
    { text: '自由职业', value: '4' },
    { text: '学生', value: '5' },
    { text: '其他', value: '6' }
  ],
  COMPANY_PROFESSION_OPTIONS: [
    // 行业
    { text: '农、林、牧、渔业', value: '1' },
    { text: '采矿业', value: '2' },
    { text: '制造业', value: '3' },
    { text: '电力、热力、燃气及水生产和供应业', value: '4' },
    { text: '建筑业', value: '5' },
    { text: '交通运输、仓储和邮政业', value: '6' },
    { text: '信息传输、软件和信息技术服务业', value: '7' },
    { text: '批发和零售业', value: '8' },
    { text: '住宿和餐饮业', value: '9' },
    { text: '金融业', value: '10' },
    { text: '房地产业', value: '11' },
    { text: '租赁和商务服务业', value: '12' },
    { text: '科学研究和技术服务业', value: '13' },
    { text: '水利、环境和公共设施管理业', value: '14' },
    { text: '居民服务、修理和其他服务业', value: '15' },
    { text: '教育', value: '16' },
    { text: '卫生和社会工作', value: '17' },
    { text: '文化、体育和娱乐业', value: '18' },
    { text: '公共管理、社会保障和社会组织', value: '19' },
    { text: '国际组织', value: '20' },
    { text: '学生', value: '21' },
    { text: '其他', value: '22' }
  ],
  YEAR_INCOME_OPTIONS: [
    // 年收入
    { text: '5万元及以下', value: '1' },
    { text: '5万元-10万元', value: '2' },
    { text: '10万元-20万元', value: '3' },
    { text: '20万元-30万元', value: '4' },
    { text: '30万元-50万元', value: '5' },
    { text: '50万元以上', value: '6' }
  ],
  LIVESTATUS_OPTIONS: [
    // 住房状况
    { text: '自置/自购', value: '1' },
    { text: '租房', value: '2' },
    { text: '集体宿舍', value: '3' },
    { text: '其他', value: '4' }
  ],
  MARRIAGE_OPTIONS: [
    // 婚姻状况
    { text: '未婚', value: '1' },
    { text: '已婚', value: '2' },
    { text: '离异', value: '3' },
    { text: '丧偶', value: '4' }
  ],
  RELATIONSHOP1_OPTIONS: [
    // 亲属关系
    { text: '父母', value: 'parent' },
    { text: '配偶', value: 'spouse' },
    { text: '子女', value: 'children' },
    { text: '兄弟姐妹', value: 'brothers' },
    { text: '其他', value: 'other' }
  ],
  RELATIONSHOP2_OPTIONS: [
    // 其他关系
    { text: '同事', value: 'colleague' },
    { text: '朋友', value: 'friend' },
    { text: '其他', value: 'classmate' }
  ],
  PERIOS_OPTIONS: [
    // 贷款时间
    { text: '1个月', value: '1' },
    { text: '3个月', value: '3' },
    { text: '6个月', value: '6' },
    { text: '12个月', value: '12' },
    { text: '24个月', value: '24' }
  ],
  WEEK_ORDER: [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ],
  LOANUSAGE_OPTIONS: [
    // 贷款用途
    { text: '个人消费', value: '个人消费' }
  ],
  LOANUSAGE_OPTIONS2: [
    // 贷款用途
    { text: '个人日常消费', value: '个人日常消费' },
    { text: '装修', value: '装修' },
    { text: '教育', value: '教育' },
    { text: '手机数码', value: '手机数码' },
    { text: '电器', value: '电器' },
    { text: '医疗', value: '医疗' },
    { text: '租房', value: '租房' },
    { text: '家具家居', value: '家具家居' },
    { text: '旅游', value: '旅游' },
    { text: '婚庆', value: '婚庆' }
  ],
  ORDER_STATUS: {
    REPAY: '待付款',
    PAYING: '支付中',
    PAIED: '已付款',
    VERIFY: '人工审核',
    FAILED: '订单失败',
    PART: '订单部分完成',
    FINISH: '订单全部完成',
    REFUND_VERIFY: '退款审核',
    VERIFY_NOPASS: '已付款',
    REFUND: '已退款',
    REFUND_FAILED: '退款失败'
  },
  ORDER_CHL_STATUS: {
    NON: '正在等待服务商处理',
    PROCESSING: '服务商处理中',
    FINISH: '完成',
    PART: '部分完成',
    FAILED: '服务商处理失败'
  },
  ORDER_PAY_TYPE: {
    WECHATPAY: '微信支付',
    ALIPAY: '支付宝支付',
    UNIONPAY: '云闪付',
    QUICKPAY: '快捷支付',
    BILLPAY: '订单分期'
  },
  CARD_TYPE: {
    年卡: 'YEAR_CARD',
    季卡: 'QUARTER_CARD',
    体验卡: 'EXP_CARD'
  },
  vipDict: {
    EXP_CARD: {
      day: 7,
      sort: 3,
      rightBlocks: [
        '会员礼包免费领',
        // "吃喝玩乐特权",
        // "返现赚钱",
        '会员爆款秒杀'
      ],
      iconDesc: '限时优惠',
      btnDesc: '',
      discount: 95,
      cardName: '周卡'
    },
    YEAR_CARD: {
      day: 365,
      sort: 1,
      rightBlocks:
        getAppVersion() === 'VERIFY'
          ? [
              // "分期购物",
              '会员礼包免费领',
              // "金融产品推荐",
              // "吃喝玩乐特权",
              // "返现赚钱",
              '会员爆款秒杀'
            ]
          : [
              // '分期购物',
              '会员礼包免费领',
              // '金融产品推荐',
              // "吃喝玩乐特权",
              // "返现赚钱",
              '会员爆款秒杀'
            ],
      iconDesc: getAppVersion() === 'VERIFY' ? '限时优惠' : '先享后付',
      btnDesc: getAppVersion() === 'VERIFY' ? '' : '先享后付  分期免息',
      discount: 20400,

      default: true,
      cardName: '年卡',
      tagName: '年度'
    },
    QUARTER_CARD: {
      day: 90,
      sort: 2,
      rightBlocks:
        getAppVersion() === 'VERIFY'
          ? [
              // "分期购物",
              '会员礼包免费领',
              // "金融产品推荐",
              // "吃喝玩乐特权",
              // "返现赚钱",
              '会员爆款秒杀'
            ]
          : [
              // '分期购物',
              '会员礼包免费领',
              // '金融产品推荐',
              // "吃喝玩乐特权",
              // "返现赚钱",
              '会员爆款秒杀'
            ],
      iconDesc: getAppVersion() === 'VERIFY' ? '限时优惠' : '先享后付',
      btnDesc: getAppVersion() === 'VERIFY' ? '' : '先享后付  分期免息',
      discount: 5707,
      cardName: '季卡',
      tagName: '季度'
    }
  },
  vipRightTypeDict: {
    推荐: '推荐',
    分期礼包: '分期礼包',
    入会礼: '入会礼',
    // 吃喝玩乐: "吃喝玩乐",
    // 返现赚钱: "返现赚钱",
    尝鲜礼: '尝鲜礼',
    评级报告: '评级报告',
    全场包邮: '全场包邮',
    精选: '精选'
  },
  agreementDict: {
    // 隐私政策
    PRIVACY: 'privacy',
    // 产品申请服务协议
    PRODUCT_SERVICE: 'product_service',
    // 用户注册协议
    REGISTER: 'register',
    // 产品服务及第三方SDK清单
    SERVICE_SDK: 'service_sdk',
    // 账户委托扣款授权书
    ACCOUNT_AUTH: 'account_auth',
    // 征信授权书
    CREDIT_AUTHORIZATION: 'credit_authorization',
    // 人脸识授权书
    FACE_RECOGNITION: 'face_recognition',
    // 信用赊购服务协议
    CREDIT_SALES: 'credit_sales',
    // 电子签章授权书
    SIGNATURE_AUTHORIZATION: 'signature_authorization',
    // 中大公证处服务协议
    ZDGZ_NF: 'zdgz_nf',
    // 征信授权书
    PARTNER_CREDIT_AUTHORIZATION: 'partner_credit_authorization',
    // 人脸识授权书
    PARTNER_FACE_RECOGNITION: 'partner_face_recognition',
    // 借款合同
    PARTNER_LOAN_CONTRACT: 'partner_loan_contract',
    // 电子签章授权书
    PARTNER_SIGNATURE_AUTHORIZATION: 'partner_signature_authorization',
    // 会员服务协议
    MEMBER: 'member',
    // 个人消费借款合同
    TONGLIAN_PERSON_LOAN_CONTRACT: 'tonglian_person_loan_contract',
    // 委托担保合同
    TONGLIAN_GUARANTEE_CONTRACT: 'tonglian_guarantee_contract',
    // 委托划扣授权书
    TONGLIAN_ACCOUNT_AUTH: 'tonglian_account_auth',
    // 征信授权书+综合信息授权书
    TONGLIAN_CREDIT_AUTHORIZATION: 'tonglian_credit_authorization',
    // 个人信息查询及使用综合授权书
    INFO_AUTHORIZATION: 'info_authorization'
  },
  PARTNER_CHANNEL_ID_DICT: {
    自平台: 'C000',
    及未: 'C016',
    恰客: 'C004'
  },
  MIN_INSTALLMENT_AMOUNT: 1000, //在main.js获取配置后会根据配置改变
  appVersion: '', //在main.js获取系统版本号后会改变
  appVersionNum: 0, //在main.js获取系统版本号后会改变
  // IOS 跳转到应用市场
  IOS_DOWN_LINK: `https://apps.apple.com/cn/app/%E9%97%AA%E8%B6%A3%E8%B4%AD/id6758933134`,
  ANDRIOD_DOWN_LINK: import.meta.env.VITE_APP_ENV == 'production'
    ? 'https://oss.joyhui.com/apk/shanqugouplatform.apk'  // 正式有额度
    : 'https://oss.joyhui.com/apk/shanqugoutest.apk',  // 测试有额度
  ANDRIOD_VRIFY_DOWN_LINK: import.meta.env.VITE_APP_ENV == 'production'
    ? 'https://oss.joyhui.com/apk/shanqugounolimit.apk'  //正式没额度
    : 'https://oss.joyhui.com/apk/shanqugounolimit.apk',   //正式没额度
  ANDRIOD_DOWN_URL: import.meta.env.VITE_APP_ENV == 'production'
    ? 'https://oss.joyhui.com'
    : 'https://testoss.joyhui.com',
  SERVICES_GROUPID: 'af3f3e28a70b8c31bc1265b96c57eed5', // 在线客服id
  SERVICES_PHONE: '400-982-8880', // 投诉服务热线
  appUrlSchemes: 'joysqg://',   //打开app

  // 会员卡价格设置
  MEMBER_CARD_PRICE: {
    YEAR_CARD: 333,
    QUARTER_CARD: 333,
    EXP_CARD: 29.9,
  }
}
export default global
