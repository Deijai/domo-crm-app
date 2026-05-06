import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Document } from '../model/document.model';

export class DocumentService extends FirebaseCrudService<Document> {
  constructor() {
    super('documents');
  }

  async validateRelations(data: CreateEntity<Document> | Partial<Document>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Document>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Document>, customId?: string): Promise<Document> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const documentService = new DocumentService();
