<script setup lang="ts">
import { ref } from 'vue';
import { UCard } from '@/components';
import DocumentsSidebar from './DocumentsSidebar.vue';
import DocumentDetails from './DocumentDetails.vue';
import type { DocumentModel } from '@/types/documents';

const searchQuery = ref('');

const documents = ref<DocumentModel[]>([
  {
    id: 1,
    name: 'Документ 1',
    description: '1233',
    image:
      'https://img.freepik.com/free-photo/rendering-summer-digital-art-illustration_23-2151242805.jpg',
  },
  {
    id: 2,
    name: 'Документ 11',
    description: '12323',
    image: 'https://img.freepik.com/free-photo/portrait-adorable-anime-dog_23-2151467330.jpg',
  },
]);

const selectedDocument = ref<{ id: string; title: string; content?: string } | null>(null);

function handleSelect() {}
</script>

<template>
  <UCard>
    <div class="documents-view-card">
      <DocumentsSidebar
        v-model:search="searchQuery"
        :documents="documents"
        @select="handleSelect"
      />
      <DocumentDetails :selectedDocument="selectedDocument" />
    </div>
  </UCard>
</template>

<style scoped lang="scss">
@use '@/assets/styles/mixins' as m;

.documents-view-card {
  @include m.row();
  height: 100%;
  overflow: hidden;
}
</style>
