import { documentsServiceInstance } from '@/services/documents.service';
import type { DocumentModel } from '@/types/documents';
import { useDebouncedRef } from '@/utils';
import { defineStore } from 'pinia';
import { ref, watch } from 'vue';

export const useDocumentsStore = defineStore('documents', () => {
  const searchQuery = useDebouncedRef('', 500);

  const documents = ref<DocumentModel[]>([]);
  const isLoading = ref(false);
  const activeDocument = ref<DocumentModel | null>(null);

  watch(searchQuery, async (newValue) => {
    if (!newValue) {
      documents.value = [];
      activeDocument.value = null;
    } else {
      isLoading.value = true;

      try {
        documents.value = await documentsServiceInstance.fetchDocumentsBySearchQuery(newValue);
      } catch (e) {
        console.error(e);
      }

      isLoading.value = false;
    }
  });

  function getDocumentById(id: number): DocumentModel | null {
    return documents.value.find((document) => document.id === id) ?? null;
  }

  function toggleActiveDocument(id: number) {
    if (activeDocument.value?.id === id) {
      activeDocument.value = null;
    } else {
      activeDocument.value = getDocumentById(id);
    }
  }

  function downloadActiveDocument() {
    if (!activeDocument.value) return;

    const blob = new Blob([activeDocument.value.description], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeDocument.value.name}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function deleteActiveDocument() {
    if (!activeDocument.value) return;

    const idToDelete = activeDocument.value.id;
    documents.value = documents.value.filter((doc) => doc.id !== idToDelete);
    activeDocument.value = null;
  }

  function clearActiveDocument() {
    activeDocument.value = null;
  }

  return {
    searchQuery,
    documents,
    isLoading,
    activeDocument,
    getDocumentById,
    setActiveDocument: toggleActiveDocument,
    downloadActiveDocument,
    deleteActiveDocument,
    clearActiveDocument,
  };
});
