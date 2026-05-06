
import { EntityRelation } from '../model/base.model';

export const crmRelations: Record<string, EntityRelation[]> = {
  companies: [{ field: 'tenantId', collection: 'tenants', required: true }],
  branches: [{ field: 'companyId', collection: 'companies', required: true }],
  teams: [
    { field: 'departmentId', collection: 'departments' },
    { field: 'managerId', collection: 'users' },
  ],
  userRoles: [
    { field: 'userId', collection: 'users', required: true },
    { field: 'roleId', collection: 'roles', required: true },
  ],
  rolePermissions: [
    { field: 'roleId', collection: 'roles', required: true },
    { field: 'permissionId', collection: 'permissions', required: true },
  ],
  customers: [
    { field: 'ownerId', collection: 'users', required: true },
    { field: 'segmentId', collection: 'customerSegments' },
    { field: 'statusId', collection: 'customerStatuses' },
    { field: 'paymentConditionId', collection: 'paymentConditions' },
    { field: 'priceTableId', collection: 'priceTables' },
  ],
  customerAddresses: [{ field: 'customerId', collection: 'customers', required: true }],
  customerContacts: [{ field: 'customerId', collection: 'customers', required: true }],
  leads: [
    { field: 'sourceId', collection: 'leadSources' },
    { field: 'statusId', collection: 'leadStatuses', required: true },
    { field: 'assignedTo', collection: 'users' },
    { field: 'campaignId', collection: 'campaigns' },
    { field: 'convertedCustomerId', collection: 'customers' },
    { field: 'convertedOpportunityId', collection: 'opportunities' },
  ],
  pipelineStages: [{ field: 'pipelineId', collection: 'pipelines', required: true }],
  opportunities: [
    { field: 'pipelineId', collection: 'pipelines', required: true },
    { field: 'stageId', collection: 'pipelineStages', required: true },
    { field: 'customerId', collection: 'customers' },
    { field: 'leadId', collection: 'leads' },
    { field: 'ownerId', collection: 'users', required: true },
    { field: 'lostReasonId', collection: 'opportunityLostReasons' },
    { field: 'campaignId', collection: 'campaigns' },
  ],
  activities: [
    { field: 'typeId', collection: 'activityTypes', required: true },
    { field: 'customerId', collection: 'customers' },
    { field: 'leadId', collection: 'leads' },
    { field: 'opportunityId', collection: 'opportunities' },
    { field: 'proposalId', collection: 'proposals' },
    { field: 'orderId', collection: 'orders' },
    { field: 'ownerId', collection: 'users', required: true },
  ],
  visits: [
    { field: 'routeId', collection: 'visitRoutes' },
    { field: 'customerId', collection: 'customers', required: true },
    { field: 'opportunityId', collection: 'opportunities' },
    { field: 'sellerId', collection: 'users', required: true },
  ],
  proposals: [
    { field: 'customerId', collection: 'customers', required: true },
    { field: 'opportunityId', collection: 'opportunities' },
    { field: 'sellerId', collection: 'users', required: true },
    { field: 'paymentConditionId', collection: 'paymentConditions' },
  ],
  proposalItems: [
    { field: 'proposalId', collection: 'proposals', required: true },
    { field: 'productId', collection: 'products' },
    { field: 'serviceId', collection: 'services' },
  ],
  orders: [
    { field: 'customerId', collection: 'customers', required: true },
    { field: 'opportunityId', collection: 'opportunities' },
    { field: 'proposalId', collection: 'proposals' },
    { field: 'sellerId', collection: 'users', required: true },
    { field: 'paymentConditionId', collection: 'paymentConditions' },
    { field: 'paymentMethodId', collection: 'paymentMethods' },
  ],
  orderItems: [
    { field: 'orderId', collection: 'orders', required: true },
    { field: 'productId', collection: 'products' },
    { field: 'serviceId', collection: 'services' },
  ],
};
