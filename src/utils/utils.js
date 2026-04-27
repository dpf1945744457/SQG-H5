import { Toast } from 'vant'


// 校验手机号码格式
export const checkPhoneNumber = function (mobile) {
  let myreg =
    /^(13[0-9]|15[0-9]|16[0-9]|17[0-9]|18[0-9]|19[0-9]|14[0-9])[0-9]{8}$/;
  return myreg.test(mobile);
};

// 对象序列化
export const urlStringify = function (options, url) {
  if (!options) {
    return "";
  }
  let str = "";
  let _path = url;
  for (let k in options) {
    let o = "";
    if (options[k]) {
      o = `&${k}=${options[k]}`;
      str += o;
    }
  }

  let _mm = str.slice(1);

  // 如果传递的有url；则返回整理后的url
  if (url) {
    let _idx = url.indexOf("?");
    if (_idx >= 0) {
      _path = _path + str;
    } else {
      _path = `${_path}?${_mm}`;
    }
    return _path;
  }

  return _mm;
};

export const toChineseNum = (number) =>{
  const chineseNum = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  const chineseUnit = ["", "十", "百", "千", "万", "亿"];
  let numStr = number.toString();
  let len = numStr.length;
  let str = "";
  for (let i = 0; i < len; i++) {
    str += chineseNum[parseInt(numStr[i])] + chineseUnit[len - 1 - i];
  }
  str = str.replace(/零[十百千]/g, "零");
  str = str.replace(/零+/g, "零");
  str = str.replace(/^零+/, "");
  str = str.replace(/零+$/, "");
  if (str[str.length - 1] === "零") {
    str = str.slice(0, -1);
  }
  return str;
}


// 复制文本
export const copyTextFn = (link = '', toast = true) => {
  if(!link) return

  const textarea = document.createElement('textarea');
  textarea.value = link;
  document.body.appendChild(textarea);

  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);

  document.execCommand('copy'); // 执行浏览器复制命令
  if(toast) Toast('复制成功')
  document.body.removeChild(textarea)
}


// 银行卡号格式化
export const formatterBankCard = value => {
  const digits = value.replace(/\D/g, '')

  // 每 4 位插入空格
  let formatted = ''
  for (let i = 0; i < digits.length; i++) {
    if (i > 0 && i % 4 === 0) {
      formatted += ' '
    }
    formatted += digits[i]
  }

  return formatted
}
export const isValidBankCard = cardNumber => {  // 校验银行卡号
  // 移除非数字字符
  const cleanNumber = cardNumber.replace(/\D/g, '')

  // 银行卡号长度通常在16-19位之间
  if (cleanNumber.length < 16 || cleanNumber.length > 19) {
    return false
  } else {
    return true
  }
}