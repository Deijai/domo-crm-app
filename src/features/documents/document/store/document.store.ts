import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Document } from '../model/document.model';

export const useDocumentStore = createEntityStore<Document>();
