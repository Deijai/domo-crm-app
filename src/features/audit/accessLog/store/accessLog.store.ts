import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { AccessLog } from '../model/accessLog.model';

export const useAccessLogStore = createEntityStore<AccessLog>();
