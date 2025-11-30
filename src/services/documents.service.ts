import type { DocumentModel } from '@/types/documents';

const API_URL = import.meta.env.VITE_BASE_API_URL || null;

export class DocumentsService {
  async fetchDocumentsBySearchQuery(searchQuery: string): Promise<DocumentModel[]> {
    const response = await fetch(`${API_URL}?search=${searchQuery}`);

    if (!response.ok) {
      throw new Error(`Ошибка ${response.status}: ${await response.text()}`);
    }

    return (await response.json()) as DocumentModel[];
  }
}

export const documentsServiceInstance = new DocumentsService();
