import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { FollowUp } from '../model/followUp.model';

export const useFollowUpStore = createEntityStore<FollowUp>();
