<template>
  <Suspense>
    <template #default>
      <router-view />
    </template>

    <template #fallback>
      <div class="loading">
        Loading...
      </div>
    </template>
  </Suspense>
</template>