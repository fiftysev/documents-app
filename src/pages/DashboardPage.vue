<script setup lang="ts">
import { TheHeader } from '@/components';
import DocumentsViewCard from '@/components/documents/DocumentsViewCard.vue';
</script>

<template>
  <section class="dashboard-page-container">
    <TheHeader>
      <template #extra>
        <p>Username</p>
      </template>
    </TheHeader>
    <section class="content">
      <DocumentsViewCard />
    </section>
  </section>
</template>

<style scoped lang="scss">
@use '@/assets/styles/mixins' as m;

.dashboard-page-container {
  height: 100%;

  @include m.column($gap: var(--size-xl));

  .content {
    flex: 1;
    min-height: 0;
  }
}
</style>
