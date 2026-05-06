import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Tenant } from '../model/tenant.model';
import { tenantService } from '../service/tenant.service';
import { useTenantStore } from '../store/tenant.store';

export const useTenantViewModel = createEntityViewModel<Tenant>(
  tenantService,
  useTenantStore
);
