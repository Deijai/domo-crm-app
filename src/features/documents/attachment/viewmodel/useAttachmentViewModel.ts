import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Attachment } from '../model/attachment.model';
import { attachmentService } from '../service/attachment.service';
import { useAttachmentStore } from '../store/attachment.store';

export const useAttachmentViewModel = createEntityViewModel<Attachment>(
  attachmentService,
  useAttachmentStore
);
