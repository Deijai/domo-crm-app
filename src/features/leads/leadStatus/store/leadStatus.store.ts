import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { LeadStatus } from '../model/leadStatus.model';

export const useLeadStatusStore = createEntityStore<LeadStatus>();
