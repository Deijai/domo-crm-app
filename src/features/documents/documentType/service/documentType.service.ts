import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { DocumentType } from '../model/documentType.model';

export class DocumentTypeService extends FirebaseCrudService<DocumentType> {
  constructor() {
    super('documentTypes');
  }

  async validateRelations(data: CreateEntity<DocumentType> | Partial<DocumentType>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<DocumentType>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<DocumentType>, customId?: string): Promise<DocumentType> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const documentTypeService = new DocumentTypeService();
