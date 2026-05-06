import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { InteractionHistory } from '../model/interactionHistory.model';
import { interactionHistoryService } from '../service/interactionHistory.service';
import { useInteractionHistoryStore } from '../store/interactionHistory.store';

export const useInteractionHistoryViewModel = createEntityViewModel<InteractionHistory>(
  interactionHistoryService,
  useInteractionHistoryStore
);
