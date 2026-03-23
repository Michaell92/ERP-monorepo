import { type RouteRecordRaw } from 'vue-router';
import Overview from './views/Overview.vue';
import Stats from './views/Stats.vue';
import App from './App.vue';

export const routes: RouteRecordRaw[] = [
    {
        path: '/dashboard',
        component: App,
        children: [
            { path: '', component: Overview },
            { path: 'stats', component: Stats },
        ],
    },
];
