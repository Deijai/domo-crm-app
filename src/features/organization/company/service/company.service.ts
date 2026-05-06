import { FirebaseCrudService, CreateEntity, UpdateEntity } from '../../../../shared/service/firebase-crud.service';
import { validateEntityRelations } from '../../../../shared/service/relationship.service';
import { Company } from '../model/company.model';

export class CompanyService extends FirebaseCrudService<Company> {
  constructor() {
    super('companies');
  }

  async validateRelations(data: CreateEntity<Company> | Partial<Company>): Promise<void> {
    await validateEntityRelations(this.collectionName, data as Record<string, any>);
  }

  override async update(id: string, data: UpdateEntity<Company>): Promise<void> {
    const current = await this.assertExists(id);
    await this.validateRelations({ ...current, ...data });
    return super.update(id, data);
  }

  override async create(data: CreateEntity<Company>, customId?: string): Promise<Company> {
    await this.validateRelations(data);
    return super.create(data, customId);
  }
}

export const companyService = new CompanyService();
