import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { Company } from '../model/company.model';
import { companyService } from '../service/company.service';
import { useCompanyStore } from '../store/company.store';

export const useCompanyViewModel = createEntityViewModel<Company>(
  companyService,
  useCompanyStore
);
