import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { ChangeLog } from '../model/changeLog.model';

export const useChangeLogStore = createEntityStore<ChangeLog>();
