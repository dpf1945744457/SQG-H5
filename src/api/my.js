import request from "@/utils/request";

// 获取金豆充值项
export const GET_GOLDEN_BEAN_LIST = (data) => {
  return request({
    url: "/utd/gateway",
    method: "post",
    data: { apiCode: "GB012", ...data },
  });
};

// 金豆充值下单
export const GET_GOLDEN_BEAN_ORDER = (data) => {
  return request({
    url: "/utd/gateway",
    method: "post",
    data: { apiCode: "GB002", ...data },
  });
};

// 获取金豆数量
export const GET_GOLDEN_BEAN_INFO = (data) => {
  return request({
    url: "/utd/gateway",
    method: "post",
    data: { apiCode: "GB001", ...data },
  });
};

// 金豆首页-获取用户金豆信息
// export const GER_MY_GOLDEN_BEAN_INFO = (data) => {
//   return request({
//     url: "/utd/gateway",
//     method: "post",
//     data: { apiCode: "GB001", ...data },
//   });
// };

// 金豆首页-获取用户金豆明细
export const GET_GOLDEN_RECORDS = (data) => {
  return request({
    url: "/utd/gateway",
    method: "post",
    data: { apiCode: "GB010", ...data },
  });
};

// 金豆首页-获取用户金豆充值明细记录
export const GET_GOLDEN_RECHARGE = (data) => {
  return request({
    url: "/utd/gateway",
    method: "post",
    data: { apiCode: "GB006", ...data },
  });
};

// 金豆首页-获取用户金豆提现记录
export const GET_GOLDEN_WITHDRWWAL = (data) => {
  return request({
    url: "/utd/gateway",
    method: "post",
    data: { apiCode: "GB009", ...data },
  });
};

// 金豆首页-金豆提现
export const SUBMIT_GOLDEN_WITHDRWWAL = (data) => {
  return request({
    url: "/utd/gateway",
    method: "post",
    data: { apiCode: "GB008", ...data },
  });
};

// 金豆首页-积分兑换金豆
export const SUBMIT_EXCHANGE_GOLDEN = (data) => {
  return request({
    url: "/utd/gateway",
    method: "post",
    data: { apiCode: "SF014", ...data },
  });
};

// 金豆首页-金豆兑换积分
export const SUBMIT_EXCHANGE_INTEGRAL = (data) => {
  return request({
    url: "/utd/gateway",
    method: "post",
    data: { apiCode: "SF013", ...data },
  });
};
