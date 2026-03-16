<script setup lang="ts">
import { ref } from 'vue';
import { TabItem, Tabs } from './types';

const { listTab } = defineProps<Tabs>()
const active = ref(listTab[0])
const setActive = (newActive: TabItem) => {
    active.value = newActive
}
</script>
<template>
    <div class="flex flex-col gap-1">
        <div class="grid">
            <button v-for="tab in listTab" :key="tab.id" @click="() => setActive(tab)">
                {{ tab.label }}
            </button>
        </div>
        <div>
            {{ active?.content }}
        </div>
    </div>
</template>