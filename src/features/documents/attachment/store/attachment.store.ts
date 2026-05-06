import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Attachment } from '../model/attachment.model';

export const useAttachmentStore = createEntityStore<Attachment>();
