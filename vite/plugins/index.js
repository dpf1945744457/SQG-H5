import vue from '@vitejs/plugin-vue'
import Imagemin from "vite-plugin-imagemin";
import createAutoImport from './auto-import'
import createSvgIcon from './svg-icon'
import createCompression from './compression'
import createSetupExtend from './setup-extend'
import styleImport, { VantResolve } from 'vite-plugin-style-import'
export default function createVitePlugins(viteEnv, isBuild = false) {
    const vitePlugins = [vue()]
    vitePlugins.push(
    Imagemin({
      // gifsicle: { optimizationLevel: 3, colors: 256 },
      // mozjpeg: { progressive: true, quality: 1 },
      // pngquant: { quality: [0.1, 0.3], speed: 11 },
    //   gifsicle: { optimizationLevel: 3, colors: 256 },
      mozjpeg: { progressive: true, quality: 75 },
      pngquant: { quality: [0.65, 0.9], speed: 11 },
      svgo: {
        plugins: [{ removeViewBox: false }, { removeEmptyAttrs: false }],
      },
      include: ["**/*.png", "**/*.jpg", "**/*.jpeg", "**/*.svg"],
    })
  );
    vitePlugins.push(createAutoImport())
	vitePlugins.push(createSetupExtend())
    vitePlugins.push(createSvgIcon(isBuild))
    vitePlugins.push(styleImport({esolves: [VantResolve()]}))
	isBuild && vitePlugins.push(...createCompression(viteEnv))
    return vitePlugins
}
