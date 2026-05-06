import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { PipelineStage } from '../model/pipelineStage.model';

export class PipelineStageService extends FirebaseCrudService<PipelineStage> {
  constructor() {
    super('pipelineStages');
  }

  async validateRelations(data: CreateEntity<PipelineStage> | Partial<PipelineStage>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<PipelineStage>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<PipelineStage>, customId?: string): Promise<PipelineStage> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const pipelineStageService = new PipelineStageService();
