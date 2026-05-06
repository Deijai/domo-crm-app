import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { ErpConnection } from '../model/erpConnection.model';
import { erpConnectionService } from '../service/erpConnection.service';
import { useErpConnectionStore } from '../store/erpConnection.store';

export const useErpConnectionViewModel = createEntityViewModel<ErpConnection>(
  erpConnectionService,
  useErpConnectionStore
);
