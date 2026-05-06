import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Campaign } from '../model/campaign.model';

export const useCampaignStore = createEntityStore<Campaign>();
