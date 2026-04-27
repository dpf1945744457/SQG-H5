import request from "@/utils/request";

// 获取购物车列表
export const getCartListApi = (data) => {
  return request({
    url: "/utd/gateway",
    method: "post",
    data: { apiCode: "MS201", ...data },
  });
};
