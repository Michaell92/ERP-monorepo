<template>
    <div>
        <h2>{{ store.title }}</h2>
        <p>Count: {{ store.count }}</p>
        <button @click="store.increment()">Increment</button>
        <button @click="store.reset()">Reset</button>
    </div>
</template>

<script setup lang="ts">
import { useDashboardStore } from '../stores/dashboard';

const store = useDashboardStore();
</script>
