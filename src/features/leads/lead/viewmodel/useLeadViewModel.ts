import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Lead } from '../model/lead.model';
import { leadService } from '../service/lead.service';
import { useLeadStore } from '../store/lead.store';

export const useLeadViewModel = createEntityViewModel<Lead>(
  leadService,
  useLeadStore
);
