import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { DocumentType } from '../model/documentType.model';

export const useDocumentTypeStore = createEntityStore<DocumentType>();
