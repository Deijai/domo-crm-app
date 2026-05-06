import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { InteractionHistory } from '../model/interactionHistory.model';

export const useInteractionHistoryStore = createEntityStore<InteractionHistory>();
