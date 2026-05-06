import { createEntityViewModel } from '../../../../shared/viewmodel/create-entity.viewmodel';
import { AuditLog } from '../model/auditLog.model';
import { auditLogService } from '../service/auditLog.service';
import { useAuditLogStore } from '../store/auditLog.store';

export const useAuditLogViewModel = createEntityViewModel<AuditLog>(
  auditLogService,
  useAuditLogStore
);
