import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { LeadStatus } from '../model/leadStatus.model';
import { leadStatusService } from '../service/leadStatus.service';
import { useLeadStatusStore } from '../store/leadStatus.store';

export const useLeadStatusViewModel = createEntityViewModel<LeadStatus>(
  leadStatusService,
  useLeadStatusStore
);
