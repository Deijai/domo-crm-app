import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Team } from '../model/team.model';

export class TeamService extends FirebaseCrudService<Team> {
  constructor() {
    super('teams');
  }

  async validateRelations(data: CreateEntity<Team> | Partial<Team>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Team>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Team>, customId?: string): Promise<Team> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const teamService = new TeamService();
