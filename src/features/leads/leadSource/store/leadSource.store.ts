import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { LeadSource } from '../model/leadSource.model';

export const useLeadSourceStore = createEntityStore<LeadSource>();
