<script setup lang="ts">
import { UInput } from '@/components/base';
import DocumentItem from './DocumentItem.vue';
import type { DocumentModel } from '@/types/documents';

defineProps<{
  documents: DocumentModel[];
}>();

const searchQueryModel = defineModel<string>('search');

defineEmits<{
  select: [id: number];
}>();
</script>

<template>
  <aside class="documents-sidebar">
    <div class="search-section">
      <h3 class="section-title">Поиск документа</h3>
      <UInput v-model="searchQueryModel" placeholder="Введите ID документа" />
    </div>

    <div class="results-section">
      <h3 class="section-title">Результаты</h3>
      <div class="results-list" v-if="documents && documents.length">
        <DocumentItem
          v-for="doc in documents"
          :key="doc.id"
          :name="doc.name"
          size="12mb"
          :image="doc.image"
          @click="$emit('select', doc.id)"
        />
      </div>
      <p v-else class="empty-state">Ничего не найдено</p>
    </div>
  </aside>
</template>

<style scoped lang="scss">
@use '@/assets/styles/mixins' as m;

.documents-sidebar {
  width: 300px;
  height: 100%;

  @include m.column($gap: var(--size-l));

  padding: var(--size-l);

  background: var(--color-bg-primary);
  border-right: 1px solid var(--color-border);

  overflow: hidden;

  .search-section,
  .results-section {
    @include m.column($gap: var(--size-m));
  }

  .results-section {
    flex: 1;
  }

  .section-title {
    font-size: 16px;
    font-weight: 600;
  }

  .results-list {
    @include m.column($gap: var(--size-s));
    overflow-y: auto;
  }

  .empty-state {
    color: var(--color-text-secondary);
    font-size: 14px;
  }
}
</style>
