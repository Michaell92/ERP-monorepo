<template>
    <Suspense>
        <template #default>
            <SettingsApp />
        </template>
        <template #fallback>
            <div>Loading settings...</div>
        </template>
    </Suspense>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue';

const SettingsApp = defineAsyncComponent(() => import('mfe_settings/SettingsApp'));
</script>
