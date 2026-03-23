<template>
    <div>
        <h1>Dashboard MFE</h1>
        <p v-if="auth.isLoggedIn">Welcome, {{ auth.user?.name }}</p>
        <p v-else>You are not logged in.</p>
        <nav>
            <RouterLink to="/dashboard">Overview</RouterLink>
            <RouterLink to="/dashboard/stats">Stats</RouterLink>
        </nav>
        <RouterView />
    </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@mfe/shared';

const auth = useAuthStore();
</script>
