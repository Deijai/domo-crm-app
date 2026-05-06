import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { ErpConnection } from '../model/erpConnection.model';

export const useErpConnectionStore = createEntityStore<ErpConnection>();
