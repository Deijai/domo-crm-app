import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Company } from '../model/company.model';

export const useCompanyStore = createEntityStore<Company>();
