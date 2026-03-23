import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
    plugins: [
        vue(),
        federation({
            name: 'mfe_settings',
            filename: 'remoteEntry.js',
            exposes: {
                './SettingsApp': './src/App.vue',
                './routes': './src/router.ts',
            },
            shared: ['vue', 'vue-router', 'pinia'],
        }),
    ],
    server: {
        port: 5002,
        cors: true,
    },
    preview: {
        port: 5002,
        cors: true,
    },
    build: {
        target: 'esnext',
        cssCodeSplit: false,
    },
});
