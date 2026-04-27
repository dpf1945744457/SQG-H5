import { Toast } from "vant";
export function onToast(callback, message, duration = 2000) {
  const toast = Toast({ message, duration: duration, forbidClick: true });
  setTimeout(() => {
    toast.clear();
    callback();
  }, duration);
}
export function onToastSucc(callback, message, duration = 2000) {
  const toast = Toast.success({ message, duration: duration, forbidClick: true });
  setTimeout(() => {
    toast.clear();
    callback();
  }, duration);
}
export function onToastFail(callback, message, duration = 2000) {
  const toast = Toast.fail({ message, duration: duration, forbidClick: true });
  setTimeout(() => {
    toast.clear();
    callback();
  }, duration);
}
