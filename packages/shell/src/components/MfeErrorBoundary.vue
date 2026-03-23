<template>
    <div v-if="error">
        <h2>Failed to load {{ name }}</h2>
        <p>This section is temporarily unavailable.</p>
        <button @click="retry">Retry</button>
    </div>
    <slot v-else />
</template>

<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue';

const props = defineProps<{ name: string }>();

const error = ref(false);

onErrorCaptured((err) => {
    console.error(`MFE ${props.name} failed:`, err);
    error.value = true;
    return false;
});

function retry() {
    error.value = false;
}
</script>
