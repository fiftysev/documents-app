<script setup lang="ts">
import { TheHeader } from '@/components';
import { UCard } from '@/components/base';
import { DocumentsSidebar, DocumentDetails } from '@/components/documents';
</script>

<template>
  <section class="dashboard-page-container">
    <TheHeader>
      <template #extra>
        <p>Username</p>
      </template>
    </TheHeader>
    <section class="content">
      <UCard>
        <div class="documents-view">
          <DocumentsSidebar />
          <DocumentDetails />
        </div>
      </UCard>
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

  .documents-view {
    @include m.row();
    height: 100%;
    overflow: hidden;
  }
}
</style>
