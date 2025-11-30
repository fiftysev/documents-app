<script setup lang="ts">
defineProps<{
  selectedDocument?: {
    id: string;
    title: string;
    content?: string;
  } | null;
}>();
</script>

<template>
  <div class="documents-content">
    <div v-if="selectedDocument" class="content-view">
      <p>{{ selectedDocument.content }}</p>
    </div>
    <div v-else class="empty-state">
      <p>Выберите документ, чтобы посмотреть его содержимое</p>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/styles/mixins' as m;

.documents-content {
  height: 100%;

  @include m.column($justify: center, $align: center);
  flex-grow: 1;

  .content-view {
    padding: var(--size-l);
  }

  .empty-state {
    color: var(--color-text-secondary);
    text-align: center;
  }
}
</style>
