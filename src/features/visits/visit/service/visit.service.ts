import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Visit } from '../model/visit.model';

export class VisitService extends FirebaseCrudService<Visit> {
  constructor() {
    super('visits');
  }

  async validateRelations(data: CreateEntity<Visit> | Partial<Visit>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Visit>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Visit>, customId?: string): Promise<Visit> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const visitService = new VisitService();
