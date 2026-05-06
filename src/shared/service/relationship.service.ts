import { crmRelations } from '../relations/crm-relations';
import { ID } from '../model/base.model';
import { FirebaseCrudService } from './firebase-crud.service';

const serviceCache = new Map<string, FirebaseCrudService<any>>();

function getGenericService(collectionName: string) {
  const cached = serviceCache.get(collectionName);
  if (cached) return cached;
  const service = new FirebaseCrudService<any>(collectionName);
  serviceCache.set(collectionName, service);
  return service;
}

export async function assertRequiredRelation(
  service: FirebaseCrudService<any>,
  id: ID | undefined,
  tenantId: ID,
  label: string
): Promise<void> {
  if (!id) throw new Error(`${label} é obrigatório.`);
  const entity = await service.assertExists(id, `${label} não encontrado.`);
  if (entity.tenantId && entity.tenantId !== tenantId) {
    throw new Error(`${label} pertence a outro tenant.`);
  }
}

export async function assertOptionalRelation(
  service: FirebaseCrudService<any>,
  id: ID | undefined,
  tenantId: ID,
  label: string
): Promise<void> {
  if (!id) return;
  const entity = await service.assertExists(id, `${label} não encontrado.`);
  if (entity.tenantId && entity.tenantId !== tenantId) {
    throw new Error(`${label} pertence a outro tenant.`);
  }
}

export async function validateEntityRelations(
  collectionName: string,
  data: Record<string, any>
): Promise<void> {
  const relations = crmRelations[collectionName] ?? [];
  if (relations.length === 0) return;

  const tenantId = data.tenantId as ID | undefined;
  if (!tenantId) {
    throw new Error('tenantId é obrigatório para validar relacionamentos.');
  }

  for (const relation of relations) {
    const relatedId = data[relation.field] as ID | undefined;
    const service = getGenericService(relation.collection);
    const label = relation.label ?? relation.field;

    if (relation.required) {
      await assertRequiredRelation(service, relatedId, tenantId, label);
    } else {
      await assertOptionalRelation(service, relatedId, tenantId, label);
    }
  }
}
