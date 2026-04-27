// bridge.js
let messageId = 0;
const messageCallbacks = {};

function sendMsg(type, params) {
    return new Promise((resolve) => {
        const id = ++messageId;
        messageCallbacks[id] = resolve;

        // 向 WebView 发送消息
        window.uni.postMessage({
            data: {
                id,
                type,
                params
            }
        });
    });
}

// 监听来自 WebView 的消息
window.ressiveMsg = function (res) {
    const { id, data } = JSON.parse(res.replace(/\r|\n/g, ''));
    if (messageCallbacks[id]) {
        messageCallbacks[id](data);
        delete messageCallbacks[id];
    }
};

window.$iframeMsg = {};
// 监听来自 内嵌iframe 的消息
window.addEventListener('message', (event) => {
    const type = event?.data?.type;
    window.$iframeMsg[type] && window.$iframeMsg[type]();
});

export { sendMsg };
