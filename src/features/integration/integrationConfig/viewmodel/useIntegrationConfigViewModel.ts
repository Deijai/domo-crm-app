import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { IntegrationConfig } from '../model/integrationConfig.model';
import { integrationConfigService } from '../service/integrationConfig.service';
import { useIntegrationConfigStore } from '../store/integrationConfig.store';

export const useIntegrationConfigViewModel = createEntityViewModel<IntegrationConfig>(
  integrationConfigService,
  useIntegrationConfigStore
);
