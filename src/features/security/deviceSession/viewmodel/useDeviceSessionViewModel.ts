import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { DeviceSession } from '../model/deviceSession.model';
import { deviceSessionService } from '../service/deviceSession.service';
import { useDeviceSessionStore } from '../store/deviceSession.store';

export const useDeviceSessionViewModel = createEntityViewModel<DeviceSession>(
  deviceSessionService,
  useDeviceSessionStore
);
