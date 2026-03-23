<template>
    <nav>
        <RouterLink to="/dashboard">Dashboard</RouterLink>
        <RouterLink to="/settings">Settings</RouterLink>
        <div>
            <span v-if="auth.isLoggedIn">{{ auth.user?.name }}</span>
            <button v-if="auth.isLoggedIn" @click="auth.logout()">Logout</button>
            <button v-else @click="auth.login('Michael', 'michael@test.com')">Login</button>
        </div>
    </nav>
    <RouterView />
</template>

<script setup lang="ts">
import { useAuthStore } from '@mfe/shared';

const auth = useAuthStore();
</script>
