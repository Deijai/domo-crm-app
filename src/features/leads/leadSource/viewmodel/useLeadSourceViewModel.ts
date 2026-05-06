import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { LeadSource } from '../model/leadSource.model';
import { leadSourceService } from '../service/leadSource.service';
import { useLeadSourceStore } from '../store/leadSource.store';

export const useLeadSourceViewModel = createEntityViewModel<LeadSource>(
  leadSourceService,
  useLeadSourceStore
);
