import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Campaign } from '../model/campaign.model';
import { campaignService } from '../service/campaign.service';
import { useCampaignStore } from '../store/campaign.store';

export const useCampaignViewModel = createEntityViewModel<Campaign>(
  campaignService,
  useCampaignStore
);
