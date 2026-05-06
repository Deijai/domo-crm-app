import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Lead } from '../model/lead.model';

export const useLeadStore = createEntityStore<Lead>();
