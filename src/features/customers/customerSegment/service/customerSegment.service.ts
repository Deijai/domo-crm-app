import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { CustomerSegment } from '../model/customerSegment.model';

export class CustomerSegmentService extends FirebaseCrudService<CustomerSegment> {
  constructor() {
    super('customerSegments');
  }

  async validateRelations(data: CreateEntity<CustomerSegment> | Partial<CustomerSegment>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<CustomerSegment>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<CustomerSegment>, customId?: string): Promise<CustomerSegment> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const customerSegmentService = new CustomerSegmentService();
