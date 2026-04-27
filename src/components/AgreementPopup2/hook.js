import { Toast } from "vant";
export function useAgreement() {
  const agreement = ref(false);
  const show = ref(false);
  const _key = ref("");
  const validAgreement = () => {
    if(!agreement.value) Toast("请先阅读并同意相关协议");
    return agreement.value;
  }
  const onAgreement = (key) => {
    _key.value = key;
    show.value = true;
  };
  return { show, _key, onAgreement, agreement ,validAgreement };
}
