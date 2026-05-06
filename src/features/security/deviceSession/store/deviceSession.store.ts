import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { DeviceSession } from '../model/deviceSession.model';

export const useDeviceSessionStore = createEntityStore<DeviceSession>();
