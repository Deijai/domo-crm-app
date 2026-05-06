import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Opportunity } from '../model/opportunity.model';

export const useOpportunityStore = createEntityStore<Opportunity>();
