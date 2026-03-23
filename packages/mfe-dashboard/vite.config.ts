import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
    plugins: [
        vue(),
        federation({
            name: 'mfe_dashboard',
            filename: 'remoteEntry.js',
            exposes: {
                './DashboardApp': './src/App.vue',
                './routes': './src/router.ts',
            },
            shared: ['vue', 'vue-router', 'pinia'],
        }),
    ],
    server: {
        port: 5001,
        cors: true,
    },
    preview: {
        port: 5001,
        cors: true,
    },
    build: {
        target: 'esnext',
        cssCodeSplit: false,
    },
});
