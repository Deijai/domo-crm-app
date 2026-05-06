import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Opportunity } from '../model/opportunity.model';
import { opportunityService } from '../service/opportunity.service';
import { useOpportunityStore } from '../store/opportunity.store';

export const useOpportunityViewModel = createEntityViewModel<Opportunity>(
  opportunityService,
  useOpportunityStore
);
