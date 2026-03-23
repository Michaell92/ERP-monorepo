<template>
    <div>
        <h1>Settings MFE</h1>
        <p v-if="auth.isLoggedIn">Logged in as {{ auth.user?.email }}</p>
        <p v-else>You are not logged in.</p>
        <nav>
            <RouterLink to="/settings">Profile</RouterLink>
            <RouterLink to="/settings/preferences">Preferences</RouterLink>
        </nav>
        <RouterView />
    </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@mfe/shared';

const auth = useAuthStore();
</script>
