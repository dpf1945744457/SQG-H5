import { checkIdentityAuthNeed, getFdAuthUrl, getAuthResult,getOtherAuthUrl } from '@/api/fdAuth'
import { getAgreenment } from '@/api/base'
import { Toast } from 'vant'
import global from '@/constant/Global'
import { requestPermissions } from "@/utils/appJS"
import { useUserStore } from '@/stores'

// 会话存储键名
const SESSION_KEY = 'fd_auth_pending'

/**
 * 法大大认证服务
 */
export default {
  /**
   * 启动认证
   * @param {Object} options 认证选项
   * @param {Object} [options.userInfo] 用户信息
   * @param {String} options.userInfo.idcard 身份证号
   * @param {String} options.userInfo.name 姓名
   * @param {String} options.returnPath 认证后返回路径
   * @param {String|String[]} options.keys 协议key（协议签署场景必传）
   * @param {Object} [options.bizData] 业务数据，会原样存储和返回
   * @returns {Promise<Object>} 认证结果
   */
  async startIdentityAuth(options) {
    try {
      let userInfo = options.userInfo;
      
      // 如果有 keys，表示协议签署场景
      if (options.keys) {
        // 如果传入了 userInfo，优先使用传入的（未实名用户填写的表单信息）
        if (!userInfo) {
          // 如果没有传入 userInfo，则从状态管理获取用户信息（已实名用户）
          const userStore = useUserStore();
          userInfo = {
            idcard: userStore.info.custIdCard.idcard,
            name: userStore.info.custIdCard.name
          };
        }
      }
      
      // 参数校验
      if (!userInfo?.idcard || !userInfo?.name) {
        Toast.fail('身份证号和姓名不能为空');
        return { success: false, error: '身份证号和姓名不能为空' };
      }

      const bundleId = global.bundleId;
      if (!bundleId) {
        console.warn('bundleId未获取到');
      }

      let needFace = false;
      let needCert = false;
      let agreementNeedFace = false;
      let agreementForceFace = false;

      // 如果有 keys，说明是协议签署场景
      if (options.keys) {
        const keys = options.keys.map(item => global.agreementDict[item]).join(",");
        // 获取协议内容
        const agreementRes = await getAgreenment({
          simple: "Y",
          keys
        });

        if (!agreementRes.data?.length) {
          Toast.fail('获取协议内容失败');
          return { success: false, error: '获取协议内容失败' };
        }

        // 检查所有协议是否需要人脸识别
        agreementNeedFace = agreementRes.data.some(item => item.needFace === "Y");
        agreementForceFace = agreementRes.data.some(item => item.forceFace === "Y");
        
        // 如果协议需要人脸识别
        if (agreementNeedFace) {
          if(agreementForceFace){
            needFace = true;
          } else {
            const checkResult = await checkIdentityAuthNeed({
              custIdcardNo: userInfo.idcard,
              custName: userInfo.name
            });

            const { custCerts } = checkResult.data || {};
            needFace = custCerts?.needFace;
          }
        }
      } else {
        // 实名认证场景
        // 检查是否需要认证
        const checkResult = await checkIdentityAuthNeed({
          custIdcardNo: userInfo.idcard,
          custName: userInfo.name
        });
        
        const { custCerts } = checkResult.data || {};
        needFace = custCerts?.needFace;
        needCert = custCerts?.needCert;
      }
      
      // 如果不需要认证，直接返回成功
      if (!needFace && !needCert) {
        // success 表示启动认证流程无异常
        // needAuth 表示是否需要认证
        // agreementNeedFace 表示协议是否需要人脸校验，这个是给借款页面判断是否要弹出验证码用的特殊字段
        return { success: true, needAuth: false, agreementNeedFace };
      }
      
      // 保存认证状态到会话
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(options))
      // console.log(111, '摄像头----------------');
      // 请求摄像头权限
      try {
        await requestPermissions([
          "android.permission.CAMERA" // 相机权限
        ]);
      } catch (error) {
        sessionStorage.removeItem(SESSION_KEY);
        console.error('请求摄像头权限失败:', error);
        Toast.fail('请允许使用摄像头权限');
        return { success: false, error: '摄像头权限获取失败' };
      }
      // console.log(222, '摄像头----------------');
      
      let urlResult = null
      // 分转
      if(options?.type == 'fz'){
        urlResult = await getOtherAuthUrl({
          custId:useUserStore().info.id,
          returnUrl: `${window.location.origin}/auth/callback`,
        })

        if(!urlResult.data.needCert){
          // 不需要人脸识别
          return { success: true, needAuth: false,agreementNeedFace: true }
        }
        // 跳转到法大大认证页面
        window.location.href = urlResult.data.url
      }else{
        // 自平台
        // 获取认证URL(自平台)
        urlResult = await getFdAuthUrl({
          custName: userInfo.name,
          custIdcardNo: userInfo.idcard,
          bundleId: bundleId,
          type: 'H5',
          returnUrl: `${window.location.origin}/auth/callback` + (options.returnPath?`?returnPath=${options.returnPath}`: ''),
          resultType: "success_redirect"
        })
        // 跳转到法大大认证页面
        window.location.href = urlResult.data
      }
 
      return { success: true, needAuth: true }
    } catch (error) {
      sessionStorage.removeItem(SESSION_KEY);
      console.error('启动认证失败:', error)
      Toast.fail('启动认证失败，请重试')
      return { success: false, error: error.message }
    }
  },
  
  /**
   * 检查认证回调并获取结果
   * @returns {Promise<Object>} 返回对象包含：
   * - cached: 缓存的认证数据，用于页面数据回显
   * - success: 认证是否成功
   * - message: 错误信息（如果有）
   */
  async checkAuthCallback(options = {}) {
    try {
      // 1. 检查是否有缓存的认证数据
      const cached = sessionStorage.getItem(SESSION_KEY);
      if (!cached) {
        return { cached: null };
      }

      const cachedData = JSON.parse(cached);
      // 2. 获取认证结果(获取自平台认证结果)
      let result = null
      if(options?.type == 'fz'){
        result = await getOtherAuthUrl({
          custId:useUserStore().info.id,
          returnUrl: `${window.location.origin}/auth/callback`,
        })
      }else{
         result = await getAuthResult();
      }
      // 3. 清除缓存
      sessionStorage.removeItem(SESSION_KEY);
      
      // 4. 返回缓存数据和认证结果
      if (result.rspCode === '0000' || result.success) {
        /* const isSuccess = result.data?.faceResult?.faceResult === 'PASS'; */
        const isSuccess =  options?.type == 'fz'? (!result.data?.needCert): (result.data?.faceResult?.faceResult === 'PASS');
        // 如果是强制人脸识别且失败，需要提示
        if (!isSuccess) {
          Toast.fail('人脸识别失败，请重试');
          return {
            cached: cachedData,
            success: false,
            message: '人脸识别失败，请重试'
          };
        }

        return {
          cached: cachedData,
          success: isSuccess,
          faceData: result.data?.faceResult
        };
      } else {
        return {
          cached: cachedData,
          success: false,
          message: result.message || '认证未通过，请重试'
        };
      }
    } catch (error) {
      console.error('处理认证回调出错:', error);
      // 发生错误时也返回缓存数据
      const cached = sessionStorage.getItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
      return {
        cached: cached ? JSON.parse(cached) : null,
        success: false,
        message: '处理认证结果失败，请重试'
      };
    }
  }
} 