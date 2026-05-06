import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { DocumentType } from '../model/documentType.model';
import { documentTypeService } from '../service/documentType.service';
import { useDocumentTypeStore } from '../store/documentType.store';

export const useDocumentTypeViewModel = createEntityViewModel<DocumentType>(
  documentTypeService,
  useDocumentTypeStore
);
