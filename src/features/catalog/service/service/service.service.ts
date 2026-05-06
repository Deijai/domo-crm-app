import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Service } from '../model/service.model';

export class ServiceService extends FirebaseCrudService<Service> {
  constructor() {
    super('services');
  }

  async validateRelations(data: CreateEntity<Service> | Partial<Service>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Service>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Service>, customId?: string): Promise<Service> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const serviceService = new ServiceService();
