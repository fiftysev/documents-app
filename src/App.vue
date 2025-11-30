<script setup lang="ts">
import { NotificationProvider } from './components';
import { DashboardPage } from './pages';
</script>

<template>
  <main class="app-container">
    <DashboardPage />
  </main>

  <NotificationProvider />
</template>

<style scoped lang="scss">
.app-container {
  height: 100%;
}
</style>
