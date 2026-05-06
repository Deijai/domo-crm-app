import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Tenant } from '../model/tenant.model';

export const useTenantStore = createEntityStore<Tenant>();
