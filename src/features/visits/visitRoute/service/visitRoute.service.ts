import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { VisitRoute } from '../model/visitRoute.model';

export class VisitRouteService extends FirebaseCrudService<VisitRoute> {
  constructor() {
    super('visitRoutes');
  }

  async validateRelations(data: CreateEntity<VisitRoute> | Partial<VisitRoute>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<VisitRoute>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<VisitRoute>, customId?: string): Promise<VisitRoute> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const visitRouteService = new VisitRouteService();
