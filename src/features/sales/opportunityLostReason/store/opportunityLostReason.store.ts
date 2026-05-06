import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { OpportunityLostReason } from '../model/opportunityLostReason.model';

export const useOpportunityLostReasonStore = createEntityStore<OpportunityLostReason>();
