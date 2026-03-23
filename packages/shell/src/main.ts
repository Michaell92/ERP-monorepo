import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import App from './App.vue';

async function bootstrap() {
    const routes: RouteRecordRaw[] = [{ path: '/', redirect: '/dashboard' }];

    try {
        const dashboardModule = await import('mfe_dashboard/routes');
        routes.push(...dashboardModule.default.routes);
    } catch (e) {
        console.error('Dashboard MFE failed to load:', e);
        routes.push({
            path: '/dashboard',
            component: () => import('./views/MfeDown.vue'),
        });
    }

    try {
        const settingsModule = await import('mfe_settings/routes');
        routes.push(...settingsModule.default.routes);
    } catch (e) {
        console.error('Settings MFE failed to load:', e);
        routes.push({
            path: '/settings',
            component: () => import('./views/MfeDown.vue'),
        });
    }

    const router = createRouter({
        history: createWebHistory(),
        routes,
    });

    const app = createApp(App);
    app.use(createPinia());
    app.use(router);
    app.mount('#app');
}

bootstrap();
