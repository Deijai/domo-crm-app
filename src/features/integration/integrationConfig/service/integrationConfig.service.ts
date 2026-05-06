import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { IntegrationConfig } from '../model/integrationConfig.model';

export class IntegrationConfigService extends FirebaseCrudService<IntegrationConfig> {
  constructor() {
    super('integrationConfigs');
  }

  async validateRelations(data: CreateEntity<IntegrationConfig> | Partial<IntegrationConfig>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<IntegrationConfig>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<IntegrationConfig>, customId?: string): Promise<IntegrationConfig> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const integrationConfigService = new IntegrationConfigService();
