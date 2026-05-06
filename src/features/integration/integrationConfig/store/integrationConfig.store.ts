import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { IntegrationConfig } from '../model/integrationConfig.model';

export const useIntegrationConfigStore = createEntityStore<IntegrationConfig>();
