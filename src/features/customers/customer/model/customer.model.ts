// src/features/customers/model/customer.model.ts

export type CustomerType = 'person' | 'company';

export type Customer = {
  id: string;
  tenantId: string;

  companyId?: string;
  branchId?: string;

  code?: string;
  name: string;
  fantasyName?: string;
  type: CustomerType;
  document?: string;

  email?: string;
  phone?: string;
  whatsapp?: string;
  website?: string;

  segmentId?: string;
  statusId?: string;
  source?: string;

  creditLimit: number;
  availableCredit: number;

  paymentConditionId?: string;
  priceTableId?: string;

  ownerId: string;

  latitude?: number;
  longitude?: number;

  notes?: string;
  active: boolean;

  createdAt: string;
  updatedAt: string;
};