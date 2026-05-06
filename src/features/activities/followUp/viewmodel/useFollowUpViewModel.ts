import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { FollowUp } from '../model/followUp.model';
import { followUpService } from '../service/followUp.service';
import { useFollowUpStore } from '../store/followUp.store';

export const useFollowUpViewModel = createEntityViewModel<FollowUp>(
  followUpService,
  useFollowUpStore
);
