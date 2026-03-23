import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useDashboardStore = defineStore('dashboard', () => {
    const count = ref(0);
    const title = ref('My Dashboard');

    function increment() {
        count.value++;
    }

    function reset() {
        count.value = 0;
    }

    return { count, title, increment, reset };
});
