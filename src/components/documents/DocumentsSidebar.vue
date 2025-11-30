<script setup lang="ts">
import { UInput } from '@/components/base';
import DocumentItem from './DocumentItem.vue';
import { Icon } from '@iconify/vue';
import { useDocumentsStore } from '@/stores/documents';
import { storeToRefs } from 'pinia';

const documentsStore = useDocumentsStore();
const { searchQuery, documents, isLoading, activeDocument } = storeToRefs(documentsStore);
</script>

<template>
  <aside class="documents-sidebar">
    <div class="search-section">
      <h3 class="section-title">Поиск документа</h3>
      <UInput v-model="searchQuery" placeholder="Введите ID документа" />
    </div>

    <div class="results-section">
      <h3 class="section-title">Результаты</h3>
      <Icon
        v-if="isLoading"
        icon="material-symbols:progress-activity"
        width="64"
        class="loading-icon"
      />
      <div class="results-list" v-else-if="documents && documents.length">
        <DocumentItem
          v-for="doc in documents"
          :class="{ selected: doc.id === activeDocument?.id }"
          :key="doc.id"
          :name="doc.name"
          :image="doc.image"
          size="12mb"
          @click="documentsStore.setActiveDocument(doc.id)"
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

  .loading-icon {
    @include m.spin();
    margin: auto;
  }

  .empty-state {
    color: var(--color-text-secondary);
    font-size: 14px;
  }

  .selected {
    background-color: var(--color-primary);
    color: #fff !important;
  }
}
</style>
