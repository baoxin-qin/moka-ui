import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    dts({
      insertTypesEntry: true,
      include: ['packages'],
      tsconfigPath: resolve(__dirname, 'tsconfig.app.json'),
    })
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'packages')
    },
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'packages/index.ts'),
      formats: ['es', 'cjs'],
      cssFileName: 'index',
    },
    rolldownOptions: {
      external: ['vue']
    }
  }
})
