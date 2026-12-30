import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import {fileURLToPath} from 'node:url'
const here=(rel:string)=>fileURLToPath(new URL(rel,import.meta.url))
export default defineConfig({
  root:here('.'),base:'/shell/client/',publicDir:false,
  plugins:[vue()],
  build:{
    outDir:here('../../public/shell/client/'),emptyOutDir:true,
    target:'es2022',assetsInlineLimit:2048,minify:true,cssCodeSplit:false,
    rollupOptions:{
      input:{archive:here('./archive.ts'),admin:here('./admin.ts'),studio:here('./studio.ts')},
      output:{entryFileNames:'[name].js',chunkFileNames:'[name]-[hash].js',assetFileNames:'[name][extname]'}
    }
  }
})
