import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Document } from '../model/document.model';
import { documentService } from '../service/document.service';
import { useDocumentStore } from '../store/document.store';

export const useDocumentViewModel = createEntityViewModel<Document>(
  documentService,
  useDocumentStore
);
