import { createEntityStore } from '../../../../shared/store/create-entity.store';
import { AuditLog } from '../model/auditLog.model';

export const useAuditLogStore = createEntityStore<AuditLog>();
