import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Signature } from '../model/signature.model';

export class SignatureService extends FirebaseCrudService<Signature> {
  constructor() {
    super('signatures');
  }

  async validateRelations(data: CreateEntity<Signature> | Partial<Signature>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Signature>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Signature>, customId?: string): Promise<Signature> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const signatureService = new SignatureService();
