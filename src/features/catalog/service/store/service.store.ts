import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { Service } from '../model/service.model';

export const useServiceStore = createEntityStore<Service>();
