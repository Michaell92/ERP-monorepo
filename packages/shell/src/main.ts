import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue';

async function bootstrap() {
    const dashboardModule = await import('mfe_dashboard/routes');
    const settingsModule = await import('mfe_settings/routes');

    const dashboardRoutes = dashboardModule.default.routes;
    const settingsRoutes = settingsModule.default.routes;

    const router = createRouter({
        history: createWebHistory(),
        routes: [{ path: '/', redirect: '/dashboard' }, ...dashboardRoutes, ...settingsRoutes],
    });

    const app = createApp(App);
    app.use(createPinia());
    app.use(router);
    app.mount('#app');
}

bootstrap();
