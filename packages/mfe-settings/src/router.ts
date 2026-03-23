import { type RouteRecordRaw } from 'vue-router';
import Profile from './views/Profile.vue';
import Preferences from './views/Preferences.vue';
import App from './App.vue';

export const routes: RouteRecordRaw[] = [
    {
        path: '/settings',
        component: App,
        children: [
            { path: '', component: Profile },
            { path: 'preferences', component: Preferences },
        ],
    },
];
