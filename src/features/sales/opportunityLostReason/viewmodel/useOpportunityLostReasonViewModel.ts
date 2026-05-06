import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { OpportunityLostReason } from '../model/opportunityLostReason.model';
import { opportunityLostReasonService } from '../service/opportunityLostReason.service';
import { useOpportunityLostReasonStore } from '../store/opportunityLostReason.store';

export const useOpportunityLostReasonViewModel = createEntityViewModel<OpportunityLostReason>(
  opportunityLostReasonService,
  useOpportunityLostReasonStore
);
