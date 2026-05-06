import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Campaign } from '../model/campaign.model';

export class CampaignService extends FirebaseCrudService<Campaign> {
  constructor() {
    super('campaigns');
  }

  async validateRelations(data: CreateEntity<Campaign> | Partial<Campaign>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Campaign>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Campaign>, customId?: string): Promise<Campaign> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const campaignService = new CampaignService();
