import { fileURLToPath, URL } from 'node:url'
import path from 'node:path'

import { defineConfig, loadEnv, type ProxyOptions } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite'
import packageJson from './package.json' with { type: 'json' }

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  const controllerProxy: ProxyOptions = {
    target: `${env.VITE_API_SCHEME}://${env.VITE_CONTROLLER_API_HOST}`,
    changeOrigin: true,
    // controllers often run with a self-signed certificate
    secure: false,
    ws: true,
    rewriteWsOrigin: true
  }
  const standaloneProxy: ProxyOptions = {
    target: `${env.VITE_API_SCHEME}://${env.VITE_STANDALONE_API_HOST}`,
    changeOrigin: true,
    // units run with a self-signed certificate
    secure: false
  }
  const proxy: Record<string, ProxyOptions> =
    env.VITE_UI_MODE === 'controller'
      ? {
          '/api': controllerProxy,
          // units served through the controller, /<unit-uuid>/
          '^/[0-9a-f-]{36}/': controllerProxy
        }
      : {
          '/api': standaloneProxy,
          // `npm run dev -- --base=/<unit-uuid>/` against a controller, the UI itself stays local
          '^/[0-9a-f-]{36}/api': controllerProxy
        }

  return {
    base: './',
    server: { proxy },
    plugins: [
      vue(),
      vueDevTools(),
      tailwindcss(),
      VueI18nPlugin({
        include: [path.resolve(import.meta.dirname, './src/i18n/**')]
      })
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    define: {
      UI_VERSION: JSON.stringify(process.env.npm_package_version),
      REQUIRED_API_VERSION: JSON.stringify(packageJson.nethsecurity.requiredApiVersion),
      MIN_UI_VERSION_FOR_DIRECT_SERVE: JSON.stringify(
        packageJson.nethsecurity.minUiVersionForDirectServe
      ),
      MIN_API_VERSION_FOR_SSH_GET_CONFIGURATION: JSON.stringify(
        packageJson.nethsecurity.minApiVersionForSshGetConfiguration
      ),
      MIN_API_VERSION_FOR_AUTOMATIC_SYSTEM_UPDATES: JSON.stringify(
        packageJson.nethsecurity.minApiVersionForAutomaticSystemUpdates
      )
    }
  }
})
