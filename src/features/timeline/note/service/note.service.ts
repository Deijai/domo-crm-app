import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Note } from '../model/note.model';

export class NoteService extends FirebaseCrudService<Note> {
  constructor() {
    super('notes');
  }

  async validateRelations(data: CreateEntity<Note> | Partial<Note>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Note>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Note>, customId?: string): Promise<Note> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const noteService = new NoteService();
