import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
    plugins: [
        vue(),
        federation({
            name: 'shell',
            remotes: {
                mfe_dashboard: 'http://localhost:5001/assets/remoteEntry.js',
                mfe_settings: 'http://localhost:5002/assets/remoteEntry.js',
            },
            shared: ['vue', 'vue-router', 'pinia'],
        }),
    ],
    server: {
        port: 5000,
    },
    build: {
        target: 'esnext',
        cssCodeSplit: false,
    },
});
