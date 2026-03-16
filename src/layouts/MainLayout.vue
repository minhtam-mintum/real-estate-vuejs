<script setup lang="ts">
import logo from '@/assets/images/logo.png'
import Button from '@/components/button/Button.vue';
import { EnumPath } from '@/utils/paths';
import { useRouter } from 'vue-router';
const router = useRouter()
</script>

<template>
    <div class="relative w-full">
        <div class="absolute top-0 left-0 h-75 w-full z-0 bg-cover bg-center"
            style="background-image: url('src/assets/images/header-background.jpg');">
        </div>
        <header class="relative w-full">
            <div class="flex flex-col w-full">
                <div class="flex flex-row justify-between items-center p-2 bg-white/30">
                    <img class="w-50 object-contain cursor-pointer" :src="logo" alt="logo"
                        @click="() => { router.push(EnumPath.home) }">
                    <div class="flex flex-row gap-4 items-center">
                        <router-link :to="EnumPath.signIn">
                            <span class="text-primary-background font-bold text-lg">Sign In</span>
                        </router-link>
                        <router-link :to="EnumPath.login">
                            <Button :class="'font-medium text-lg'">Login</Button>
                        </router-link>
                    </div>
                </div>
                <div class="flex justify-center h-30 w-full pt-2">
                    <h1 class="font-bold text-4xl text-center text-secondary-text">A great house at a great price!</h1>
                </div>
            </div>
        </header>

        <main class="relative">
            <router-view />
        </main>
    </div>
</template>