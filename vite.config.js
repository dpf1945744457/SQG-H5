/*
 * @Author: 吴楠 809136891@qq.com
 * @Date: 2025-04-09 10:50:25
 * @LastEditors: 吴楠 809136891@qq.com
 * @LastEditTime: 2025-04-10 14:54:59
 * @FilePath: \xhy-h5\vite.config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineConfig, loadEnv } from "vite";
import path from "path";
import createVitePlugins from "./vite/plugins";

// https://vitejs.dev/config/
export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd());
  return {
    plugins: createVitePlugins(env, command === "build"),
    resolve: {
      // 解析
      alias: {
        // 重命名路劲
        // 设置路径
        "~": path.resolve(__dirname, "./"),
        // 设置别名
        "@": path.resolve(__dirname, "./src"),
      },
      extensions: [".js", ".ts", ".jsx", ".tsx", ".json", ".vue", ".mjs"], // 类型： string[] 导入时想要省略的扩展名列表。
    },
    build: {
      terserOptions: {
        compress: {
          drop_console: mode === "production",
          drop_debugger: mode === "production",
        },
      },
    },
    server: {
      port: 5002, // 服务端口
      open: false, // 是否自动打开浏览器
      host: "0.0.0.0", // 主机名字
      proxy: {
        // 代理
        "/dev-api": {
          target: "https://testapp6.shanqugou.com",   //测试
          // target: 'https://app.shanqugou.com',  //正式
          ws: false,
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/dev-api/, ""),
        },
        // 查额度相关接口
        "/another-api": {
          target: "https://testopenapi6.shanqugou.com",  //测试
          // target: 'http://openapi.shanqugou.com',  //正式
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/another-api/, ""),
        },
      },
      cors: true,
    },
  };
});
