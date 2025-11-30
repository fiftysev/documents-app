<script setup lang="ts">
import { useDocumentsStore } from '@/stores/documents';
import { storeToRefs } from 'pinia';
import { UButton } from '@/components/base';
import emptyImagePlaceholder from '@/assets/empty-image.png';

const documentsStore = useDocumentsStore();
const { activeDocument } = storeToRefs(documentsStore);

function handleDownload() {
  documentsStore.downloadActiveDocument();
}

function handleDelete() {
  documentsStore.deleteActiveDocument();
}
</script>

<template>
  <div class="documents-content">
    <div v-if="activeDocument" class="content-view">
      <img
        class="document-image"
        :src="activeDocument.image || emptyImagePlaceholder"
        :alt="activeDocument.name"
      />
      <div class="document-info">
        <h2 class="document-title">{{ activeDocument.name }}</h2>
        <div class="document-actions">
          <UButton @click="handleDownload" variant="primary">Скачать</UButton>
          <UButton @click="handleDelete" variant="danger" :disabled="!activeDocument.image"
            >Удалить</UButton
          >
        </div>
        <div class="document-description">
          <h3 class="description-title">Описание:</h3>
          <p class="description-text">{{ activeDocument.description }}</p>
        </div>
      </div>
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

  flex-grow: 1;
  padding: var(--size-xl);

  .content-view {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    justify-content: flex-start;
    gap: var(--size-l);
  }

  .document-image {
    width: 100%;
    object-fit: cover;
    border: 1px solid var(--color-border);
  }

  .document-title {
    margin-bottom: var(--size-s);

    font-size: 20px;
    font-weight: 600;
  }

  .document-actions {
    @include m.row($gap: var(--size-m));
    margin-bottom: var(--size-l);
  }

  .document-description {
    @include m.column($gap: var(--size-s));
  }

  .description-title {
    font-size: 16px;
    font-weight: 600;
  }

  .description-text {
    color: var(--color-text-secondary);
  }

  .empty-state {
    @include m.column($align: center, $justify: center);
    height: 100%;
    color: var(--color-text-secondary);
    text-align: center;
  }
}
</style>
