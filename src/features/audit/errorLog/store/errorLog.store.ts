import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { ErrorLog } from '../model/errorLog.model';

export const useErrorLogStore = createEntityStore<ErrorLog>();
