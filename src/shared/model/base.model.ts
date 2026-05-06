export type ID = string;
export type ISODateString = string;

export type BaseEntity = {
  id: ID;
  tenantId: ID;
  createdAt: ISODateString;
  updatedAt: ISODateString;
};

export type EntityRef = {
  collection: string;
  id: ID;
};

export type EntityRelation = {
  field: string;
  collection: string;
  required?: boolean;
  many?: boolean;
};
