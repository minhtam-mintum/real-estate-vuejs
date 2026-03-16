<script setup lang="ts">

</script>
<template>
    <button v-bind="$attrs" class="bg-primary-background text-white py-3 px-6 rounded-3xl cursor-pointer">
        <slot />
    </button>
</template>
