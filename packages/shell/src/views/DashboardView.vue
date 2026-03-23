<template>
    <Suspense>
        <template #default>
            <DashboardApp />
        </template>
        <template #fallback>
            <div>Loading dashboard...</div>
        </template>
    </Suspense>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue';

const DashboardApp = defineAsyncComponent(() => import('mfe_dashboard/DashboardApp'));
</script>
