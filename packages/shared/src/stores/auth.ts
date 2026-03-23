import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useAuthStore = defineStore('auth', () => {
    const user = ref<{ name: string; email: string } | null>(null);
    const token = ref<string | null>(null);

    const isLoggedIn = computed(() => !!token.value);

    function login(name: string, email: string) {
        user.value = { name, email };
        token.value = 'fake-jwt-token';
    }

    function logout() {
        user.value = null;
        token.value = null;
    }

    return { user, token, isLoggedIn, login, logout };
});
