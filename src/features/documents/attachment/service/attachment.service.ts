import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Attachment } from '../model/attachment.model';

export class AttachmentService extends FirebaseCrudService<Attachment> {
  constructor() {
    super('attachments');
  }

  async validateRelations(data: CreateEntity<Attachment> | Partial<Attachment>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Attachment>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Attachment>, customId?: string): Promise<Attachment> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const attachmentService = new AttachmentService();
