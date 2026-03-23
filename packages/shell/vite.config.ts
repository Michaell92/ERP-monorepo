import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd());

    return {
        plugins: [
            vue(),
            federation({
                name: 'shell',
                remotes: {
                    mfe_dashboard: `${env.VITE_DASHBOARD_URL}/assets/remoteEntry.js`,
                    mfe_settings: `${env.VITE_SETTINGS_URL}/assets/remoteEntry.js`,
                },
                shared: ['vue', 'vue-router', 'pinia'],
            }),
        ],
        server: {
            port: 5000,
        },
        build: {
            target: 'esnext',
        },
    };
});
