import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Pipeline } from '../model/pipeline.model';

export class PipelineService extends FirebaseCrudService<Pipeline> {
  constructor() {
    super('pipelines');
  }

  async validateRelations(data: CreateEntity<Pipeline> | Partial<Pipeline>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Pipeline>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Pipeline>, customId?: string): Promise<Pipeline> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const pipelineService = new PipelineService();
